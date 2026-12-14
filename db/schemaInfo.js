import mongoose from "mongoose";
const schemaInfo = new mongoose.Schema({ load_date_time: { type: Date, required: true } }, { collection: "schemaInfos" });
export default mongoose.models.SchemaInfo || mongoose.model("SchemaInfo", schemaInfo);
