import {Request, Response} from "express";
import {ClassModel} from "../models/class.model";
import {DailyLogModel} from "../models/dailyLog.model";
import {ChildModel} from "../models/child.model";
import {CenterModel} from "../models/center.model";
import {DailyLogTypeModel} from "../models/dailyLogType.model";
import cache from "../models/cache";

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


function getCurrentMonthRange() {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const firstDayNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    return { firstDay, firstDayNextMonth };
}

export const analyticsLog = async (req: Request, res: Response) => {
    try {
        // if cache exists, return it
        if (cache.monthlyAnalytics) {
            return res.json({
                source: "cache",
                data: cache.monthlyAnalytics,
                calculatedAt: cache.lastUpdated
            });
        }

        const { firstDay, firstDayNextMonth } = getCurrentMonthRange();

        // aggregation pipeline
        const results = await DailyLogModel.aggregate([
            { $match: { timestamp: { $gte: firstDay, $lt: firstDayNextMonth } } },
            { $unwind: "$dailyLogTypes" },
            {
                $lookup: {
                    from: "dailylogtypes",
                    localField: "dailyLogTypes",
                    foreignField: "_id",
                    as: "logtype"
                }
            },
            { $unwind: "$logtype" },
            {
                $group: {
                    _id: { type: "$logtype.type", value: "$logtype.value" },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    type: "$_id.type",
                    value: "$_id.value",
                    count: 1
                }
            },
            { $sort: { type: 1, value: 1 } }
        ]);

        // Update cache
        cache.monthlyAnalytics = results;
        cache.lastUpdated = new Date();

        return res.json({
            source: "fresh",
            data: results,
            calculatedAt: cache.lastUpdated
        });
    } catch (err) {
        console.error("Error in monthly analytics:", err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}