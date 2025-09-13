import {Request, Response} from "express";
import {ClassModel} from "../models/class.model";
import {DailyLogModel} from "../models/dailyLog.model";
import {ChildModel} from "../models/child.model";
import {CenterModel} from "../models/center.model";
import {DailyLogTypeModel} from "../models/dailyLogType.model";

export const filterDailyLogs = async (req: Request, res: Response) => {
    try {
        const {centerId, classId, childId, dailyLogTypeId, page = "1", limit = "10"} = req.query;

        // Build filter dynamically
        const filter: any = {};
        if (centerId) filter.centerId = centerId;
        if (classId) filter.classId = classId;
        if (childId) filter.childId = childId;
        if (dailyLogTypeId) filter.dailyLogTypes = {
            $in: [dailyLogTypeId]
        };

        const pageNumber = parseInt(page as string, 10);
        const pageSize = parseInt(limit as string, 10);

        const logs = await DailyLogModel.find(filter)
            .populate("childId", "name", ChildModel)
            .populate("classId", "name", ClassModel)
            .populate("centerId", "name", CenterModel)
            .populate("dailyLogTypes", "type value", DailyLogTypeModel)
            .sort({timestamp: -1}) // newest first
            .skip((pageNumber - 1) * pageSize)
            .limit(pageSize);

        const total = await DailyLogModel.countDocuments(filter);

        res.json({
            total,
            page: pageNumber,
            limit: pageSize,
            data: logs,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({message: "Error fetching daily logs"});
    }
};