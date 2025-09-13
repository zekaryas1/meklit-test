import mongoose, {Schema} from "mongoose";

interface IActionType extends Document {
    type: string;
}
const ActionTypeSchema = new Schema<IActionType>({
    type: { type: String, required: true },
});
export const ActionTypeModel = mongoose.model<IActionType>("ActionType", ActionTypeSchema);