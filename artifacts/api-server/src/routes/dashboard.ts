import { Router } from "express";
import { db } from "@workspace/db";
import { resourcesTable } from "@workspace/db";
import { desc, count, sql, eq } from "drizzle-orm";
import { GetRecentResourcesQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/dashboard/stats", async (_req, res) => {
  const [totalResult] = await db.select({ count: count() }).from(resourcesTable);
  const total = totalResult?.count ?? 0;

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [weekResult] = await db
    .select({ count: count() })
    .from(resourcesTable)
    .where(sql`${resourcesTable.createdAt} >= ${weekAgo}`);

  const [monthResult] = await db
    .select({ count: count() })
    .from(resourcesTable)
    .where(sql`${resourcesTable.createdAt} >= ${monthAgo}`);

  const typeCounts = await db
    .select({
      resourceType: resourcesTable.resourceType,
      cnt: count(),
    })
    .from(resourcesTable)
    .groupBy(resourcesTable.resourceType)
    .orderBy(desc(sql`count(*)`))
    .limit(1);

  const [favsResult] = await db
    .select({ count: count() })
    .from(resourcesTable)
    .where(eq(resourcesTable.isFavourite, true));

  res.json({
    totalResources: total,
    thisWeek: weekResult?.count ?? 0,
    thisMonth: monthResult?.count ?? 0,
    mostUsedType: typeCounts[0]?.resourceType ?? null,
    favouritesCount: favsResult?.count ?? 0,
  });
});

router.get("/dashboard/recent", async (req, res) => {
  const parseResult = GetRecentResourcesQueryParams.safeParse(req.query);
  const limit = parseResult.success ? (parseResult.data.limit ?? 5) : 5;

  const resources = await db
    .select()
    .from(resourcesTable)
    .orderBy(desc(resourcesTable.createdAt))
    .limit(limit);

  res.json(
    resources.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }))
  );
});

router.get("/dashboard/by-type", async (_req, res) => {
  const result = await db
    .select({
      resourceType: resourcesTable.resourceType,
      count: count(),
    })
    .from(resourcesTable)
    .groupBy(resourcesTable.resourceType);

  res.json(result.map((r) => ({ resourceType: r.resourceType, count: r.count })));
});

export default router;
