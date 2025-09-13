import express from "express";
import {
    getAllCenters,
    getClassesByCenter,
    getChildrenByClass,
    getAllDailyLogTypes,
    getAllIncidentTypes,
    getAllActionTypes,
} from "../controllers/meta.controller";

const router = express.Router();

// Centers
router.get("/centers", getAllCenters);

// Classes by center
router.get("/classes/center/:centerId", getClassesByCenter);

// Children by class
router.get("/children/class/:classId", getChildrenByClass);

// Daily Log Types
router.get("/dailyLogTypes", getAllDailyLogTypes);

// Incident Types
router.get("/incidentTypes", getAllIncidentTypes);

// Action Types
router.get("/actionTypes", getAllActionTypes);

export default router;