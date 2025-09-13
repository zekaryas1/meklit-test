import express from "express";
import {filterDailyLogs} from "../controllers/dailyLog.controller";

const router = express.Router();

router.get("/filter", filterDailyLogs);

export default router;