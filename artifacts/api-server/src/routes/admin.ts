import { Router, type IRouter } from "express";
import { sql, desc } from "drizzle-orm";
import { db, pageViewsTable, quoteRequestsTable } from "@workspace/db";
import {
  AdminLoginBody,
  AdminLoginResponse,
  GetAdminAnalyticsResponse,
  RecordPageViewBody,
} from "@workspace/api-zod";
import { requireAdminKey } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.post("/admin/login", async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    req.log.error("ADMIN_PASSWORD is not configured");
    res.status(500).json({ error: "Admin access is not configured" });
    return;
  }

  if (parsed.data.password !== adminPassword) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }

  res.json(AdminLoginResponse.parse({ key: adminPassword }));
});

router.get(
  "/admin/analytics",
  requireAdminKey,
  async (_req, res): Promise<void> => {
    const [{ count: totalPageViews }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(pageViewsTable);

    const [{ count: totalQuoteRequests }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(quoteRequestsTable);

    const popular = await db
      .select({
        path: pageViewsTable.path,
        views: sql<number>`count(*)::int`,
      })
      .from(pageViewsTable)
      .groupBy(pageViewsTable.path)
      .orderBy(desc(sql`count(*)`))
      .limit(10);

    res.json(
      GetAdminAnalyticsResponse.parse({
        totalPageViews,
        totalQuoteRequests,
        popularPages: popular,
      }),
    );
  },
);

router.post("/analytics/pageview", async (req, res): Promise<void> => {
  const parsed = RecordPageViewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await db.insert(pageViewsTable).values(parsed.data);
  res.sendStatus(204);
});

export default router;
