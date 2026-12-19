const mongoose = require("mongoose");

const createdResumeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
      index: true
    },
    templateId: { type: String, trim: true, default: "custom-template" },
    title: { type: String, trim: true, default: "" },
    resumeData: { type: mongoose.Schema.Types.Mixed, default: {} },
    resumeLink: { type: String, trim: true, default: "" },
    resumeUrl: { type: String, trim: true, default: "" },
    resumeName: { type: String, trim: true, default: "" },
    resumeFileName: { type: String, trim: true, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CreatedResume", createdResumeSchema);
