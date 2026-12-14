import mongoose from "mongoose";
import crypto from "node:crypto";
import User from "./userModel.js";
import Photo from "./photoModel.js";
import SchemaInfo from "./schemaInfo.js";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/photo-sharing";
const passwordForStorage = (password) => { const salt = crypto.randomBytes(16).toString("hex"); return `${salt}:${crypto.scryptSync(password, salt, 64).toString("hex")}`; };
await mongoose.connect(uri);
await Promise.all([User.deleteMany({}), Photo.deleteMany({}), SchemaInfo.deleteMany({})]);
const users = await User.create([
  { login_name: "alex", password: passwordForStorage("photo123"), first_name: "Alex", last_name: "Morgan", location: "Hà Nội", description: "A street photographer collecting quiet moments.", occupation: "Product designer" },
  { login_name: "jamie", password: passwordForStorage("photo123"), first_name: "Jamie", last_name: "Lee", location: "Đà Nẵng", description: "Coffee, trails, and cameras.", occupation: "Developer" },
  { login_name: "sam", password: passwordForStorage("photo123"), first_name: "Sam", last_name: "Nguyen", location: "Hồ Chí Minh", description: "I like bright colors and open skies.", occupation: "Illustrator" }
]);
await Photo.create([
  { user_id: users[0]._id, file_name: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85", caption: "Before the city wakes", date_time: new Date(), comments: [{ comment: "Beautiful light.", user_id: users[1]._id, date_time: new Date() }] },
  { user_id: users[1]._id, file_name: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85", caption: "The best part of the morning", date_time: new Date(), comments: [] },
  { user_id: users[2]._id, file_name: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85", caption: "A little colour for your day", date_time: new Date(), comments: [] }
]);
await SchemaInfo.create({ load_date_time: new Date() });
await mongoose.disconnect();
console.log("MongoDB photo-sharing dataset loaded.");
