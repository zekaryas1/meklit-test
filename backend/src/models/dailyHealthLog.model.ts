import mongoose, {Schema, Types} from "mongoose";

interface IHealthRecordLog extends Document {
    childId: Types.ObjectId;
    classId: Types.ObjectId;
    centerId: Types.ObjectId;
    recordedByUserId: Types.ObjectId;
    timestamp: Date;
    detail: string;
    incidentTypeIds: Types.ObjectId[];
    actionTakenTypeIds: Types.ObjectId[];
}

const HealthRecordLogSchema = new Schema<IHealthRecordLog>({
    childId: {type: Schema.Types.ObjectId, ref: "Child", required: true},
    classId: {type: Schema.Types.ObjectId, ref: "Class", required: true},
    centerId: {type: Schema.Types.ObjectId, ref: "Center", required: true},
    recordedByUserId: {type: Schema.Types.ObjectId, required: true},
    timestamp: {type: Date, default: Date.now},
    detail: {type: String},
    incidentTypeIds: [{type: Schema.Types.ObjectId, ref: "IncidentType"}],
    actionTakenTypeIds: [{type: Schema.Types.ObjectId, ref: "ActionType"}],
});
export const HealthRecordLogModel = mongoose.model<IHealthRecordLog>(
    "HealthRecordLog",
    HealthRecordLogSchema
);