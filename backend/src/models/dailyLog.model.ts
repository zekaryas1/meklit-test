import mongoose, {Schema, Types} from "mongoose";

interface IDailyLog extends Document {
    childId: Types.ObjectId;
    classId: Types.ObjectId;
    centerId: Types.ObjectId;
    staffId: Types.ObjectId;
    timestamp: Date;
    detail: string;
    dailyLogTypes: Types.ObjectId[];
}

const DailyLogSchema = new Schema<IDailyLog>({
    childId: {type: Schema.Types.ObjectId, ref: "Child", required: true},
    classId: {type: Schema.Types.ObjectId, ref: "Class", required: true},
    centerId: {type: Schema.Types.ObjectId, ref: "Center", required: true},
    staffId: {type: Schema.Types.ObjectId, required: true},
    timestamp: {type: Date, default: Date.now},
    detail: {type: String},
    dailyLogTypes: [{type: Schema.Types.ObjectId, ref: "DailyLogType"}],
});
export const DailyLogModel = mongoose.model<IDailyLog>("DailyLog", DailyLogSchema);