import mongoose, {Schema} from "mongoose";

interface IDailyLogType extends Document {
    type: string;
    value: string;
}
const DailyLogTypeSchema = new Schema<IDailyLogType>({
    type: { type: String, required: true },
    value: { type: String, required: true },
});
export const DailyLogTypeModel = mongoose.model<IDailyLogType>("DailyLogType", DailyLogTypeSchema);