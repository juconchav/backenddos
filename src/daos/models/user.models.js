import mongoose from "mongoose";

const userCollection = "usuarios"

const userSchema = new mongoose.Schema({
    first_name: {type: String, required: true, max:200},
    last_name: { type: String, required: true, max: 200},
    email: { type: String, required: true, max:300},
    resetPasswordToken: { type: String, default: null},
    resetPasswordExpires: { type: Date, default: null}
})


const userModel = mongoose.model(userCollection, userSchema)

export default userModel