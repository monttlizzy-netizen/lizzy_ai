import { Router } from "express";
import { db } from "@workspace/db";
import { resourcesTable } from "@workspace/db";
import { eq, desc, ilike, or, and } from "drizzle-orm";
import {
  ListResourcesQueryParams,
  CreateResourceBody,
  GetResourceParams,
  UpdateResourceParams,
  UpdateResourceBody,
  DeleteResourceParams,
  ToggleFavouriteParams,
  DuplicateResourceParams,
} from "@workspace/api-zod";

const router = Router();

function serializeResource(r: typeof resourcesTable.$inferSelect) {
  return {
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

router.get("/resources", async (req, res) => {
  const parseResult = ListResourcesQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }
  const { resourceType, folderId, favouritesOnly, search, limit = 50, offset = 0 } = parseResult.data;

  const conditions = [];

  if (resourceType) {
    conditions.push(eq(resourcesTable.resourceType, resourceType));
  }
  if (folderId !== undefined && folderId !== null) {
    conditions.push(eq(resourcesTable.folderId, folderId));
  }
  if (favouritesOnly) {
    conditions.push(eq(resourcesTable.isFavourite, true));
  }
  if (search) {
    conditions.push(
      or(
        ilike(resourcesTable.title, `%${search}%`),
        ilike(resourcesTable.topic, `%${search}%`)
      )
    );
  }

  const query = db
    .select()
    .from(resourcesTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(resourcesTable.createdAt))
    .limit(limit)
    .offset(offset);

  const resources = await query;
  res.json(resources.map(serializeResource));
});

router.post("/resources", async (req, res) => {
  const parseResult = CreateResourceBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { title, resourceType, curriculum, grade, studentAge, englishLevel, topic, lessonDuration, specialInstructions, content, folderId } = parseResult.data;

  const [resource] = await db
    .insert(resourcesTable)
    .values({
      title,
      resourceType,
      curriculum,
      grade,
      studentAge: studentAge ?? null,
      englishLevel: englishLevel ?? null,
      topic,
      lessonDuration: lessonDuration ?? null,
      specialInstructions: specialInstructions ?? null,
      content,
      folderId: folderId ?? null,
    })
    .returning();

  res.status(201).json(serializeResource(resource));
});

router.get("/resources/:id", async (req, res) => {
  const parseResult = GetResourceParams.safeParse({ id: Number(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [resource] = await db
    .select()
    .from(resourcesTable)
    .where(eq(resourcesTable.id, parseResult.data.id));

  if (!resource) {
    res.status(404).json({ error: "Resource not found" });
    return;
  }

  res.json(serializeResource(resource));
});

router.patch("/resources/:id", async (req, res) => {
  const paramsResult = UpdateResourceParams.safeParse({ id: Number(req.params.id) });
  const bodyResult = UpdateResourceBody.safeParse(req.body);

  if (!paramsResult.success || !bodyResult.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const updates: Partial<typeof resourcesTable.$inferInsert> = {
    updatedAt: new Date(),
  };
  if (bodyResult.data.title !== undefined) updates.title = bodyResult.data.title;
  if (bodyResult.data.folderId !== undefined) updates.folderId = bodyResult.data.folderId;
  if (bodyResult.data.content !== undefined) updates.content = bodyResult.data.content;

  const [resource] = await db
    .update(resourcesTable)
    .set(updates)
    .where(eq(resourcesTable.id, paramsResult.data.id))
    .returning();

  if (!resource) {
    res.status(404).json({ error: "Resource not found" });
    return;
  }

  res.json(serializeResource(resource));
});

router.delete("/resources/:id", async (req, res) => {
  const parseResult = DeleteResourceParams.safeParse({ id: Number(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  await db.delete(resourcesTable).where(eq(resourcesTable.id, parseResult.data.id));
  res.status(204).send();
});

router.patch("/resources/:id/favourite", async (req, res) => {
  const parseResult = ToggleFavouriteParams.safeParse({ id: Number(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [existing] = await db
    .select()
    .from(resourcesTable)
    .where(eq(resourcesTable.id, parseResult.data.id));

  if (!existing) {
    res.status(404).json({ error: "Resource not found" });
    return;
  }

  const [resource] = await db
    .update(resourcesTable)
    .set({ isFavourite: !existing.isFavourite, updatedAt: new Date() })
    .where(eq(resourcesTable.id, parseResult.data.id))
    .returning();

  res.json(serializeResource(resource));
});

router.post("/resources/:id/duplicate", async (req, res) => {
  const parseResult = DuplicateResourceParams.safeParse({ id: Number(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [existing] = await db
    .select()
    .from(resourcesTable)
    .where(eq(resourcesTable.id, parseResult.data.id));

  if (!existing) {
    res.status(404).json({ error: "Resource not found" });
    return;
  }

  const [resource] = await db
    .insert(resourcesTable)
    .values({
      title: `${existing.title} (Copy)`,
      resourceType: existing.resourceType,
      curriculum: existing.curriculum,
      grade: existing.grade,
      studentAge: existing.studentAge,
      englishLevel: existing.englishLevel,
      topic: existing.topic,
      lessonDuration: existing.lessonDuration,
      specialInstructions: existing.specialInstructions,
      content: existing.content,
      isFavourite: false,
      folderId: existing.folderId,
    })
    .returning();

  res.status(201).json(serializeResource(resource));
});

export default router;
