import readline from "readline";

import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import {ClassModel} from "../models/class.model";
import {CenterModel} from "../models/center.model";
import {ChildModel} from "../models/child.model";
import {IncidentTypeModel} from "../models/incidentType.model";
import {ActionTypeModel} from "../models/actionType.model";
import {DailyLogTypeModel} from "../models/dailyLogType.model";
import {DailyLogModel} from "../models/dailyLog.model";
import {HealthRecordLogModel} from "../models/dailyHealthLog.model";


async function seed(mongoDbUri: string) {
    await mongoose.connect(mongoDbUri);
    console.log("Connected to MongoDB for seeding...");

    // ----- Seed Centers -----
    const centers = await CenterModel.insertMany([
        {name: "Sunshine Academy"},
        {name: "Bright Minds School"},
    ]);
    console.log("Seeded Centers:", centers.map((c) => c.name));

    // ----- Seed Classes (2 per center) -----
    const classes = await ClassModel.insertMany([
        {name: "Nursery A", centerId: centers[0]._id},
        {name: "Nursery B", centerId: centers[0]._id},
        {name: "Preschool A", centerId: centers[1]._id},
        {name: "Preschool B", centerId: centers[1]._id},
    ]);
    console.log("Seeded Classes:", classes.map((c) => c.name));

    // ----- Seed Children (2 per class = 8 total) -----
    const childNames = [
        "Alem",
        "Biruk",
        "Cherenet",
        "Desalgn",
        "Endal",
        "Feven",
        "Gebre",
        "Hannah",
    ];
    const childrenData = classes.flatMap((cls, i) =>
        childNames.slice(i * 2, i * 2 + 2).map((name) => ({
            name,
            classId: cls._id,
            centerId: cls.centerId,
        }))
    );
    const children = await ChildModel.insertMany(childrenData);
    console.log("Seeded Children:", children.map((c) => c.name));

    // ----- Seed Types -----
    const incidentTypes = await IncidentTypeModel.insertMany([
        {type: "Illness"},
        {type: "Injury"},
        {type: "Allergic Reaction"},
    ]);
    const actionTypes = await ActionTypeModel.insertMany([
        {type: "Given Medication"},
        {type: "Taken to Hospital"},
        {type: "Parents Notified"},
    ]);
    const dailyLogTypes = await DailyLogTypeModel.insertMany([
        {type: "Nap", value: "Morning Nap"},
        {type: "Nap", value: "Afternoon Nap"},
        {type: "Nap", value: "No Nap"},
        {type: "Mood", value: "Happy"},
        {type: "Mood", value: "Sad"},
        {type: "Mood", value: "Engaged"},
        {type: "Meal", value: "Finished"},
        {type: "Meal", value: "Some eaten"},
        {type: "Meal", value: "Nothing eaten"},
    ]);
    console.log("Seeded Types");

    // ----- Generate Daily Logs + Health Logs -----
    const startDate = new Date("2025-09-16T08:00:00Z");
    const staffId = new mongoose.Types.ObjectId(); // fake staff/user

    const dailyLogs: any[] = [];
    const healthLogs: any[] = [];

    children.forEach((child) => {
        for (let day = 0; day < 20; day++) {
            const timestamp = new Date(startDate);
            timestamp.setDate(startDate.getDate() - day);

            // Pick random daily log types
            const randomDailyTypes = [
                dailyLogTypes[Math.floor(Math.random() * dailyLogTypes.length)]._id,
            ];

            dailyLogs.push({
                childId: child._id,
                classId: child.classId,
                centerId: child.centerId,
                staffId,
                timestamp,
                detail: `Daily activity log for ${child.name} on ${timestamp.toDateString()}`,
                dailyLogTypes: randomDailyTypes,
            });

            // Add some health logs (not every day)
            if (Math.random() > 0.7) {
                const randomIncident =
                    incidentTypes[Math.floor(Math.random() * incidentTypes.length)]._id;
                const randomAction =
                    actionTypes[Math.floor(Math.random() * actionTypes.length)]._id;

                healthLogs.push({
                    childId: child._id,
                    classId: child.classId,
                    centerId: child.centerId,
                    recordedByUserId: staffId,
                    timestamp,
                    detail: `Health record for ${child.name} on ${timestamp.toDateString()}`,
                    incidentTypeIds: [randomIncident],
                    actionTakenTypeIds: [randomAction],
                });
            }
        }
    });

    await DailyLogModel.insertMany(dailyLogs);
    await HealthRecordLogModel.insertMany(healthLogs);

    console.log(
        `Seeded ${dailyLogs.length} daily logs and ${healthLogs.length} health logs`
    );

    await mongoose.disconnect();
    console.log("Seeding complete. Connection closed.");
}


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question(
    "⚠️ Are you sure you want to seed the database? This can DELETE/DUPLICATE existing data! (yes/no): ",
    async (answer) => {
        rl.close();

        if (answer.toLowerCase() !== "yes") {
            console.log("❌ Seeding aborted by user.");
            process.exit(0);
        }

        const MongoDB_URI = process.env.MONGODB_URI
        if (MongoDB_URI){
            seed(MongoDB_URI).catch((err) => {
                console.error("Error in seeding:", err);
                mongoose.disconnect();
            });
        }else{
            console.error("MongoDB connection uri is undefined");
        }
    }
);

