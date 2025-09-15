import express from "express";
import {analyticsLog, filterDailyLogs} from "../controllers/dailyLog.controller";

const router = express.Router();

router.get("/filter", filterDailyLogs);
router.get("/analytics", analyticsLog);

export default router;