const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", index: true },
    resumeLink: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true },
    password: { type: String, select: false },
    phoneNumber: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
