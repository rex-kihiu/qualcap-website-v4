import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger";

/**
 * Gates admin-only routes with a shared secret passed via the `x-admin-key`
 * header. The key must equal the ADMIN_PASSWORD secret. This is a
 * single-owner passcode gate (not a multi-user auth system) suitable for the
 * one CMS operator managing this site.
 */
export function requireAdminKey(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    logger.error("ADMIN_PASSWORD is not configured");
    res.status(500).json({ error: "Admin access is not configured" });
    return;
  }

  const providedKey = req.header("x-admin-key");
  if (!providedKey || providedKey !== adminPassword) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  next();
}
