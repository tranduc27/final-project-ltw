import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({ comment: { type: String, required: true, trim: true }, date_time: { type: Date, required: true, default: Date.now }, user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true } });
const photoSchema = new mongoose.Schema({ user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, file_name: { type: String, required: true }, caption: { type: String, default: "" }, date_time: { type: Date, required: true, default: Date.now }, comments: { type: [commentSchema], default: [] } }, { collection: "photos" });
export default mongoose.models.Photo || mongoose.model("Photo", photoSchema);
