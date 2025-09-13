import mongoose, {Schema} from "mongoose";

interface IIncidentType extends Document {
    type: string;
}
const IncidentTypeSchema = new Schema<IIncidentType>({
    type: { type: String, required: true },
});
export const IncidentTypeModel = mongoose.model<IIncidentType>("IncidentType", IncidentTypeSchema);