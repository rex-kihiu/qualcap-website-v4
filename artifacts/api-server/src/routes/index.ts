import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import companyRouter from "./company";
import productsRouter from "./products";
import projectsRouter from "./projects";
import teamRouter from "./team";
import testimonialsRouter from "./testimonials";
import certificationsRouter from "./certifications";
import quotesRouter from "./quotes";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(companyRouter);
router.use(productsRouter);
router.use(projectsRouter);
router.use(teamRouter);
router.use(testimonialsRouter);
router.use(certificationsRouter);
router.use(quotesRouter);

export default router;
