import { Router } from "express";
import { db } from "@workspace/db";
import { foldersTable, resourcesTable } from "@workspace/db";
import { eq, count } from "drizzle-orm";
import { CreateFolderBody, DeleteFolderParams } from "@workspace/api-zod";

const router = Router();

router.get("/folders", async (_req, res) => {
  const folders = await db.select().from(foldersTable).orderBy(foldersTable.name);

  const withCounts = await Promise.all(
    folders.map(async (folder) => {
      const [result] = await db
        .select({ count: count() })
        .from(resourcesTable)
        .where(eq(resourcesTable.folderId, folder.id));
      return {
        ...folder,
        resourceCount: result?.count ?? 0,
        createdAt: folder.createdAt.toISOString(),
      };
    })
  );

  res.json(withCounts);
});

router.post("/folders", async (req, res) => {
  const parseResult = CreateFolderBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const [folder] = await db
    .insert(foldersTable)
    .values({
      name: parseResult.data.name,
      colour: parseResult.data.colour ?? null,
    })
    .returning();

  res.status(201).json({ ...folder, resourceCount: 0, createdAt: folder.createdAt.toISOString() });
});

router.delete("/folders/:id", async (req, res) => {
  const parseResult = DeleteFolderParams.safeParse({ id: Number(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  // Remove folder reference from resources first
  await db
    .update(resourcesTable)
    .set({ folderId: null })
    .where(eq(resourcesTable.folderId, parseResult.data.id));

  await db.delete(foldersTable).where(eq(foldersTable.id, parseResult.data.id));
  res.status(204).send();
});

export default router;
