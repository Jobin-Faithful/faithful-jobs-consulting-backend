const fs = require("fs/promises");
const bcrypt = require("bcryptjs");
const Resume = require("./resume.model");

exports.create = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Resume file is required" });
  }

  const { email, password, phoneNumber } = req.body;
  // if (!email || !password || !phoneNumber) {
  //   await fs.unlink(req.file.path).catch(() => {});
  //   return res.status(400).json({ success: false, message: "email, password, and phoneNumber are required" });
  // }

  try {
    const resume = await Resume.create({
      // employee: req.user.id,
      resumeLink: `/uploads/resumes/${req.file.filename}`,
      // email,
      // password: await bcrypt.hash(password, 12),
      // phoneNumber
    });
    return res.status(201).json({
      success: true,
      message: "Resume saved successfully",
      data: { id: resume._id, resumeLink: resume.resumeLink, email: resume.email, phoneNumber: resume.phoneNumber }
    });
  } catch (error) {
    await fs.unlink(req.file.path).catch(() => {});
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.listMine = async (req, res) => {
  try {
    const resumes = await Resume.find({ employee: req.user.id })
      .select("resumeLink email phoneNumber createdAt updatedAt")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: resumes });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
