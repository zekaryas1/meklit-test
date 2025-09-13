import express from "express";
import {filterHealthLogs} from "../controllers/healthLog.controller";

const router = express.Router();

router.get("/filter", filterHealthLogs);

export default router;