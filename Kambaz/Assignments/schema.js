import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    description: String,
    course: { type: String, ref: "CourseModel", required: true },
    dueDate: Date,
    availableFrom: Date,
    availableUntil: Date,
    points: { type: Number, default: 100 },
    published: { type: Boolean, default: false },
    submissionTypes: [String],
    allowedFileTypes: [String],
  },
  { 
    collection: "assignments",
    timestamps: true 
  }
);

export default assignmentSchema;