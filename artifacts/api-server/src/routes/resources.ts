import { Router } from "express";
import { db } from "@workspace/db";
import { resourcesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListResourcesQueryParams,
  CreateResourceBody,
  GetResourceParams,
  DeleteResourceParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/resources", async (req, res) => {
  const parseResult = ListResourcesQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }
  const { resourceType, limit = 20, offset = 0 } = parseResult.data;

  const query = db
    .select()
    .from(resourcesTable)
    .orderBy(desc(resourcesTable.createdAt))
    .limit(limit)
    .offset(offset);

  let resources;
  if (resourceType) {
    resources = await db
      .select()
      .from(resourcesTable)
      .where(eq(resourcesTable.resourceType, resourceType))
      .orderBy(desc(resourcesTable.createdAt))
      .limit(limit)
      .offset(offset);
  } else {
    resources = await query;
  }

  res.json(resources.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/resources", async (req, res) => {
  const parseResult = CreateResourceBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { title, resourceType, curriculum, grade, studentAge, englishLevel, topic, lessonDuration, specialInstructions, content } = parseResult.data;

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
    })
    .returning();

  res.status(201).json({ ...resource, createdAt: resource.createdAt.toISOString() });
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

  res.json({ ...resource, createdAt: resource.createdAt.toISOString() });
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

export default router;
