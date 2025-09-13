import mongoose, {Schema, Types} from "mongoose";

interface IChild extends Document {
    name: string;
    centerId: Types.ObjectId;
    classId: Types.ObjectId;
}
const ChildSchema = new Schema<IChild>({
    name: { type: String, required: true },
    centerId: { type: Schema.Types.ObjectId, ref: "Center", required: true },
    classId: { type: Schema.Types.ObjectId, ref: "Class", required: true },
});
export const ChildModel = mongoose.model<IChild>("Child", ChildSchema);
