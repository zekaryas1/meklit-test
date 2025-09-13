import mongoose, {Schema} from "mongoose";

interface ICenter extends Document {
    name: string;
}
const CenterSchema = new Schema<ICenter>({
    name: { type: String, required: true },
});
export const CenterModel = mongoose.model<ICenter>("Center", CenterSchema);
