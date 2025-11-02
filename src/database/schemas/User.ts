import { Schema, Document, Types, model } from "mongoose";

export interface User extends Document
{
    _id: Types.ObjectId,
    name: string,
    hash: string,
    email: string,
    posts: Types.ObjectId[],
}

const UserSchema = new Schema<User>({
    name: { type: String, required: true },
    hash: { type: String, required: false },
    email: { type: String, required: true, unique: true },
    posts: [{ type: Types.ObjectId, ref: "posts" }]
});

export default model("User", UserSchema);