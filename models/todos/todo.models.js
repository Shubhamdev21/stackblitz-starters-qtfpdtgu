import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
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
  //ARRAY
  subTodos: [
      {
          type: mongoose.Schema.Types.ObjectId,
          ref: "SubTodo",
      },
  ], // Array of Sub-Todos

  },{timestamps:true}
);

export const Todo = mongoose.model("Todo", todoSchema);