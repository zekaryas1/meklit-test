import mongoose, {Schema, Types} from "mongoose";

interface IClass extends Document {
    name: string;
    centerId: Types.ObjectId;
}
const ClassSchema = new Schema<IClass>({
    name: { type: String, required: true },
    centerId: { type: Schema.Types.ObjectId, ref: "Center", required: true },
});
export const ClassModel = mongoose.model<IClass>("Class", ClassSchema);