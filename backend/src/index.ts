import dotenv from "dotenv";
dotenv.config();

import express, {Request, Response} from "express";
import mongoose from "mongoose";
import dailyLogRoutes from "./routes/dailyLog.routes";
import healthLogRoutes from "./routes/healthLog.routes";
import metaRoute from "./routes/meta.route";
import cors from "cors"

const app = express();
const port = process.env.PORT || 3000;
const frontendUrl = process.env.CORS_FRONTEND_URL

app.use(express.json());
app.use(cors({
    origin: frontendUrl,
    optionsSuccessStatus: 200,
}))

// Routes
app.use("/dailyLogs", dailyLogRoutes);
app.use("/healthLogs", healthLogRoutes);
app.use("/meta", metaRoute);

// Example route
app.get("/", (req: Request, res: Response) => {
    res.send("GET request /")
});


const MONGODB_URI = process.env.MONGODB_URI

if (MONGODB_URI){
    mongoose
        .connect(MONGODB_URI)
        .then(() => {
            console.log("MongoDB connected");
            app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
        })
        .catch((err) => console.error("MongoDB connection error", err));
}else{
    console.error("MongoDB connection uri is undefined");
}