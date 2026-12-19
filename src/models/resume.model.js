const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", index: true },
    resumeLink: { type: String, trim: true },
    name: { type: String, trim: true },
    experience: { type: String, trim: true },
    employmentType: { type: String, trim: true },
    education: { type: String, trim: true },
    skills: { type: String, trim: true },
    additionalInformation: { type: String, trim: true },
    workExperience: { type: String, trim: true },
    certifications: { type: String, trim: true },
    projects: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true },
    password: { type: String, select: false },
    phoneNumber: { type: String, trim: true },
    jobTitle: { type: String, trim: true },
    location: { type: String, trim: true },
    linkedInProfile: { type: String, trim: true },
    // githubProfile: { type: String, trim: true },
    // portfolioWebsite: { type: String, trim: true },
    // languages: { type: String, trim: true },
    // certificationsDetails: { type: String, trim: true },
    // awardsAndHonors: { type: String, trim: true },
    // volunteerExperience: { type: String, trim: true },
    // references: { type: String, trim: true },
  },  
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);