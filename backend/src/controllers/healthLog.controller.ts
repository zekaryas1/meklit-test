import { Request, Response } from "express";
import {HealthRecordLogModel} from "../models/dailyHealthLog.model";
import {ChildModel} from "../models/child.model";
import {ClassModel} from "../models/class.model";
import {CenterModel} from "../models/center.model";
import {IncidentTypeModel} from "../models/incidentType.model";
import {ActionTypeModel} from "../models/actionType.model";

export const filterHealthLogs = async (req: Request, res: Response) => {
    try {
        const { centerId, classId, childId, incidentTypeId, page = "1", limit = "10" } = req.query;

        // Build filter dynamically
        const filter: any = {};
        if (centerId) filter.centerId = centerId;
        if (classId) filter.classId = classId;
        if (childId) filter.childId = childId;
        if (incidentTypeId) filter.incidentTypeIds = {
            $in: [incidentTypeId]
        };

        const pageNumber = parseInt(page as string, 10);
        const pageSize = parseInt(limit as string, 10);

        const logs = await HealthRecordLogModel.find(filter)
            .populate("childId", "name", ChildModel)
            .populate("classId", "name", ClassModel)
            .populate("centerId", "name", CenterModel)
            .populate("incidentTypeIds", "type", IncidentTypeModel)
            .populate("actionTakenTypeIds", "type", ActionTypeModel)
            .sort({ timestamp: -1 }) // newest first
            .skip((pageNumber - 1) * pageSize)
            .limit(pageSize);

        const total = await HealthRecordLogModel.countDocuments(filter);

        res.json({
            total,
            page: pageNumber,
            limit: pageSize,
            data: logs,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching health logs" });
    }
};