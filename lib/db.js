import crypto from "node:crypto";
import mongoose from "mongoose";
import User from "@/db/userModel";
import Photo from "@/db/photoModel";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/photo-sharing";
const mongo = globalThis.__photoShareMongo || { connection: null };
globalThis.__photoShareMongo = mongo;

export async function connectMongo() {
  if (!mongo.connection) mongo.connection = mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  return mongo.connection;
}

function hashPassword(password, salt) { return crypto.scryptSync(password, salt, 64).toString("hex"); }
export function passwordForStorage(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${salt}:${hashPassword(password, salt)}`;
}
export function verifyPassword(user, password) {
  if (!user?.password || !password) return false;
  const [salt, expected] = user.password.split(":");
  if (!salt || !expected) return false;
  const received = hashPassword(password, salt);
  return expected.length === received.length && crypto.timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(received, "hex"));
}
export function publicUser(user) {
  if (!user) return null;
  const value = user.toObject ? user.toObject() : user;
  return { _id: String(value._id), login_name: value.login_name, first_name: value.first_name, last_name: value.last_name, location: value.location || "", description: value.description || "", occupation: value.occupation || "" };
}
export function navigationUser(user) { return { _id: String(user._id), first_name: user.first_name, last_name: user.last_name }; }
function serializeComment(comment) {
  const commenter = comment.user_id;
  return { _id: String(comment._id), comment: comment.comment, date_time: comment.date_time, user: { _id: String(commenter._id), first_name: commenter.first_name, last_name: commenter.last_name } };
}
export function photoSummary(photo) {
  return { _id: String(photo._id), user_id: String(photo.user_id), file_name: photo.file_name, caption: photo.caption || "", date_time: photo.date_time, comments: (photo.comments || []).map(serializeComment) };
}
export function isValidId(value) { return mongoose.isValidObjectId(value); }
export async function findUserByLogin(loginName) { await connectMongo(); return User.findOne({ login_name: loginName }).exec(); }
export async function getUser(id) { if (!isValidId(id)) return null; await connectMongo(); return User.findById(id).exec(); }
export async function listNavigationUsers() { await connectMongo(); return User.find({}, "_id first_name last_name").sort({ first_name: 1, last_name: 1 }).lean().exec(); }
export async function createUser(data) {
  await connectMongo();
  return User.create({ login_name: data.login_name, password: passwordForStorage(data.password), first_name: data.first_name, last_name: data.last_name, location: data.location || "", description: data.description || "", occupation: data.occupation || "" });
}
export async function photosForUser(userId) {
  if (!isValidId(userId)) return null;
  await connectMongo();
  if (!await User.exists({ _id: userId })) return null;
  const photos = await Photo.find({ user_id: userId }).populate("comments.user_id", "first_name last_name").sort({ date_time: -1 }).exec();
  return photos.map(photoSummary);
}
export async function detailedPhoto(id) {
  if (!isValidId(id)) return null;
  await connectMongo();
  const photo = await Photo.findById(id).populate("comments.user_id", "first_name last_name").exec();
  return photo ? photoSummary(photo) : null;
}
export async function addComment(photoId, userId, comment) {
  if (!isValidId(photoId) || !isValidId(userId)) return null;
  await connectMongo();
  const photo = await Photo.findById(photoId).exec();
  if (!photo) return null;
  photo.comments.push({ comment, user_id: userId, date_time: new Date() });
  await photo.save();
  const added = photo.comments.at(-1);
  const author = await User.findById(userId, "first_name last_name").lean().exec();
  return { _id: String(added._id), comment: added.comment, date_time: added.date_time, user: { _id: String(userId), first_name: author.first_name, last_name: author.last_name } };
}
export async function createPhoto({ userId, fileName, caption }) {
  if (!isValidId(userId)) return null;
  await connectMongo();
  const photo = await Photo.create({ user_id: userId, file_name: fileName, caption, date_time: new Date(), comments: [] });
  return photoSummary(photo);
}
