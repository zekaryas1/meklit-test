import {Request, Response} from "express";
import {CenterModel} from "../models/center.model";
import {ClassModel} from "../models/class.model";
import {ChildModel} from "../models/child.model";
import {DailyLogTypeModel} from "../models/dailyLogType.model";
import {IncidentTypeModel} from "../models/incidentType.model";
import {ActionTypeModel} from "../models/actionType.model";

export const getAllCenters = async (_req: Request, res: Response) => {
    try {
        const centers = await CenterModel.find({});
        res.json(centers);
    } catch (err) {
        res.status(500).json({message: "Error fetching centers", error: err});
    }
};

// --- Classes by center ---
export const getClassesByCenter = async (req: Request, res: Response) => {
    try {
        const {centerId} = req.params;
        const classes = await ClassModel.find({centerId});
        res.json(classes);
    } catch (err) {
        res.status(500).json({message: "Error fetching classes", error: err});
    }
};

// --- Children by class ---
export const getChildrenByClass = async (req: Request, res: Response) => {
    try {
        const {classId} = req.params;
        const children = await ChildModel.find({classId});
        res.json(children);
    } catch (err) {
        res.status(500).json({message: "Error fetching children", error: err});
    }
};

// --- Daily Log Types ---
export const getAllDailyLogTypes = async (_req: Request, res: Response) => {
    try {
        const types = await DailyLogTypeModel.find({});
        res.json(types);
    } catch (err) {
        res.status(500).json({message: "Error fetching daily log types", error: err});
    }
};

// --- Incident Types ---
export const getAllIncidentTypes = async (_req: Request, res: Response) => {
    try {
        const types = await IncidentTypeModel.find({});
        res.json(types);
    } catch (err) {
        res.status(500).json({message: "Error fetching incident types", error: err});
    }
};

// --- Action Types ---
export const getAllActionTypes = async (_req: Request, res: Response) => {
    try {
        const types = await ActionTypeModel.find({});
        res.json(types);
    } catch (err) {
        res.status(500).json({message: "Error fetching action types", error: err});
    }
};