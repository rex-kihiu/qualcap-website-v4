import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, certificationsTable } from "@workspace/db";
import {
  ListCertificationsResponse,
  CreateCertificationBody,
  CreateCertificationResponse,
  DeleteCertificationParams,
} from "@workspace/api-zod";
import { requireAdminKey } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/certifications", async (_req, res): Promise<void> => {
  const certifications = await db
    .select()
    .from(certificationsTable)
    .orderBy(certificationsTable.createdAt);
  res.json(ListCertificationsResponse.parse(certifications));
});

router.post(
  "/certifications",
  requireAdminKey,
  async (req, res): Promise<void> => {
    const parsed = CreateCertificationBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.message });
      return;
    }

    const [certification] = await db
      .insert(certificationsTable)
      .values(parsed.data)
      .returning();

    res.status(201).json(CreateCertificationResponse.parse(certification));
  },
);

router.delete(
  "/certifications/:id",
  requireAdminKey,
  async (req, res): Promise<void> => {
    const params = DeleteCertificationParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: params.error.message });
      return;
    }

    const [certification] = await db
      .delete(certificationsTable)
      .where(eq(certificationsTable.id, params.data.id))
      .returning();

    if (!certification) {
      res.status(404).json({ error: "Certification not found" });
      return;
    }

    res.sendStatus(204);
  },
);

export default router;
