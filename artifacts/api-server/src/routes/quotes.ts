import { Router, type IRouter } from "express";
import { db, quoteRequestsTable } from "@workspace/db";
import {
  ListQuoteRequestsResponse,
  CreateQuoteRequestBody,
  CreateQuoteRequestResponse,
} from "@workspace/api-zod";
import { requireAdminKey } from "../middlewares/adminAuth";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get(
  "/quotes",
  requireAdminKey,
  async (_req, res): Promise<void> => {
    const quotes = await db
      .select()
      .from(quoteRequestsTable)
      .orderBy(desc(quoteRequestsTable.createdAt));
    res.json(ListQuoteRequestsResponse.parse(quotes));
  },
);

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = CreateQuoteRequestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [quote] = await db
    .insert(quoteRequestsTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(CreateQuoteRequestResponse.parse(quote));
});

export default router;
