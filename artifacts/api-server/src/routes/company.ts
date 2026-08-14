import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, companyInfoTable } from "@workspace/db";
import {
  GetCompanyInfoResponse,
  UpdateCompanyInfoBody,
  UpdateCompanyInfoResponse,
} from "@workspace/api-zod";
import { requireAdminKey } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/company", async (_req, res): Promise<void> => {
  const [company] = await db.select().from(companyInfoTable).limit(1);

  if (!company) {
    res.status(404).json({ error: "Company info not found" });
    return;
  }

  res.json(GetCompanyInfoResponse.parse(company));
});

router.patch(
  "/company",
  requireAdminKey,
  async (req, res): Promise<void> => {
    const parsed = UpdateCompanyInfoBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.message });
      return;
    }

    const [existing] = await db.select().from(companyInfoTable).limit(1);
    if (!existing) {
      res.status(404).json({ error: "Company info not found" });
      return;
    }

    const [company] = await db
      .update(companyInfoTable)
      .set(parsed.data)
      .where(eq(companyInfoTable.id, existing.id))
      .returning();

    res.json(UpdateCompanyInfoResponse.parse(company));
  },
);

export default router;
