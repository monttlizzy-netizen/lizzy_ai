import { Router, type IRouter } from "express";
import healthRouter from "./health";
import resourcesRouter from "./resources";
import dashboardRouter from "./dashboard";
import generateRouter from "./generate";
import foldersRouter from "./folders";

const router: IRouter = Router();

router.use(healthRouter);
router.use(resourcesRouter);
router.use(dashboardRouter);
router.use(generateRouter);
router.use(foldersRouter);

export default router;
