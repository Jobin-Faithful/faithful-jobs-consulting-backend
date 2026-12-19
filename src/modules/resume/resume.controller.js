const fs = require("fs/promises");
const http = require("http");
const https = require("https");
const path = require("path");
const { randomUUID } = require("crypto");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Resume = require("../../models/resume.model");
const CreatedResume = require("../../models/templateCreatedResume");
const Employee = require("../../models/EmployeeProfile");


exports.saveUserResume = async (req, res) => {
  const { name, email, password, phoneNumber, resumeId,
    experience,
    employmentType,
    education,
    skills,
    additionalInformation,
    workExperience,
    certifications,
    projects,
    jobTitle,
    location,
    linkedInProfile,
  } = req.body;

  try {
    if (!resumeId) {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "Resume file is required" });
      }

      const resume = await Resume.create({
        resumeLink: `/uploads/resumes/${req.file.filename}`,

      });

      return res.status(201).json({
        success: true,
        message: "Resume uploaded successfully",
        data: {
          id: resume._id,
          resumeLink: resume.resumeLink
        }
      });
    }

    if (!mongoose.isValidObjectId(resumeId)) {
      await cleanupUploadedFile(req);
      return res.status(400).json({ success: false, message: "Invalid resumeId" });
    }

    if (!email || !email.trim()) {
      await cleanupUploadedFile(req);
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const resume = await Resume.findById(resumeId);
    if (!resume) {
      await cleanupUploadedFile(req);
      return res.status(404).json({ success: false, message: "Resume not found" });
    }

    if (req.file) {
      resume.resumeLink = `/uploads/resumes/${req.file.filename}`;
    }

    const normalizedEmail = email.toLowerCase().trim();
    let employee = await Employee.findOne({ email: normalizedEmail });
    const hashedPassword = password ? await bcrypt.hash(password, 12) : undefined;

    if (!employee) {
      if (!name || !password) {
        await cleanupUploadedFile(req);
        return res.status(400).json({
          success: false,
          message: "Name and password are required to create a new employee account"
        });
      }

      employee = await Employee.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        phone: phoneNumber || "",
        resume: resume.resumeLink,

      });
    } else {
      const employeeUpdates = {
        resume: resume.resumeLink,
        experience,
        employmentType,
        education,
        skills,
        additionalInformation,
        workExperience,
        certifications,
        projects,
        jobTitle,
        location,
        linkedInProfile,
      };

      if (name) employeeUpdates.name = name.trim();
      if (phoneNumber !== undefined) employeeUpdates.phone = phoneNumber;
      if (hashedPassword) employeeUpdates.password = hashedPassword;

      employee = await Employee.findByIdAndUpdate(
        employee._id,
        {
          $set: employeeUpdates
        },
        { new: true, runValidators: true }
      );
    }

    resume.email = normalizedEmail;
    resume.phoneNumber = phoneNumber || resume.phoneNumber;
    resume.employee = employee._id;
    resume.experience = experience || resume.experience;
    resume.employmentType = employmentType || resume.employmentType;
    resume.education = education || resume.education;
    resume.skills = skills || resume.skills;
    resume.additionalInformation = additionalInformation || resume.additionalInformation;
    resume.workExperience = workExperience || resume.workExperience;
    resume.certifications = certifications || resume.certifications;
    resume.projects = projects || resume.projects;
    resume.jobTitle = jobTitle || resume.jobTitle;
    resume.location = location || resume.location;
    resume.linkedInProfile = linkedInProfile || resume.linkedInProfile;
    resume.name = name || resume.name;
    if (hashedPassword) resume.password = hashedPassword;
    await resume.save();

    return res.status(200).json({
      success: true,
      message: "Resume saved successfully",
      data: {
        id: resume._id,
        resumeLink: resume.resumeLink,
        employeeId: employee._id,
        email: resume.email,
        phoneNumber: resume.phoneNumber
      }
    });
  } catch (error) {
    console.error("Error saving resume:", error);
    await cleanupUploadedFile(req);
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.fetchbyUserid = async (req, res) => {
  try {
    const resumes = await Resume.findOne({ employee: req.user.id })
      .sort({ createdAt: -1 })
      .populate("employee", "-password -tokenVersion");
    return res.status(200).json({ success: true, data: resumes });
  } catch (error) {
    if (error.name === "MongoNetworkError" || error.name === "MongooseServerSelectionError") {
      return res.status(503).json({
        success: false,
        message: "Database temporarily unavailable. Please check the MongoDB network/TLS connection.",
        code: "DATABASE_CONNECTION_ERROR"
      });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.saveTemplateResume = async (req, res) => {
  try {
    // const { resumeLink } = req.body;

    // if (!resumeLink || !String(resumeLink).trim()) {
    //   return res.status(400).json({ success: false, message: "resumeLink is required" });
    // }

    const resumeUrl = `/uploads/templateResume/${req.file.filename}`;

    const createdResume = await CreatedResume.create({
      employeeId: req.user.id,
      resumeLink: resumeUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Resume downloaded and saved successfully",
      data: createdResume
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.fetchTemplateResume = async (req, res) => {
  try {
    const createdResume = await CreatedResume.findOne({ employeeId: req.user._id })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: createdResume
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
