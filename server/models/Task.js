const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    payment: { type: Number, required: true },
    deadline: { type: Date, required: true },
    status: {
      type: String,
      enum: ["open", "in_progress", "submitted"],
      default: "open",
    },
    acceptedAt: { type: Date, default: null },
    submissionLink: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema);
