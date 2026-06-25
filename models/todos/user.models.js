import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // we will write all the fields here
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
  },

  email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
  },

  password: {
      type: String,
      required: true,
  }


  },{timestamps:true}
);

export const User = mongoose.model("User", userSchema);