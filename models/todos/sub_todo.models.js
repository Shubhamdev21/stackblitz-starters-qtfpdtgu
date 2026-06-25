import mongoose from "mongoose";

const subTodoSchema = new mongoose.Schema(
  {
    // we will write all the fields here
    content: {
      type: String,
      required: true,
  },
  
  complete: {
      type: Boolean,
      default: false,
  },
  
  createdBy: {
      type: mongoose.Schema.Types.ObjectId, // CONNECT TO OTHER FILES FIELDS
      ref: "User",
  },
   

},{timestamps:true}
);

export const subTodo = mongoose.model("subTodo", todoSchema);