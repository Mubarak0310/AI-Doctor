import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import diagnosisRouter from "./diagnosis.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/diagnosis", diagnosisRouter);

export default router;
