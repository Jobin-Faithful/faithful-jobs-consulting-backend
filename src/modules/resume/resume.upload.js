const fs = require("fs");
const path = require("path");
const multer = require("multer");
const { randomUUID } = require("crypto");

const resumeDirectory = path.resolve(__dirname, "../../../uploads/resumes");
fs.mkdirSync(resumeDirectory, { recursive: true });

const allowedExtensions = new Set([".pdf", ".doc", ".docx"]);
const allowedMimeTypes = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
]);
const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, resumeDirectory),
  filename: (_req, file, callback) => callback(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`)
});

const uploadResume = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.has(extension) || !allowedMimeTypes.has(file.mimetype)) {
      const error = new Error("Resume must be a PDF, DOC, or DOCX file");
      error.statusCode = 400;
      return callback(error);
    }
    callback(null, true);
  }
}).fields([
  { name: "resume", maxCount: 1 },
  { name: "resumeLink", maxCount: 1 }
]);

const templateResumeDirectory = path.resolve(__dirname, "../../../uploads/templateResume");
fs.mkdirSync(templateResumeDirectory, { recursive: true });

const templateResumeStorage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, templateResumeDirectory),
  filename: (_req, file, callback) => callback(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`)
});

const uploadTemplateResume = multer({
  storage: templateResumeStorage,
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.has(extension) || !allowedMimeTypes.has(file.mimetype)) {
      const error = new Error("Resume must be a PDF, DOC, or DOCX file");
      error.statusCode = 400;
      return callback(error);
    }
    callback(null, true);
  }
}).single("resume");

module.exports = { uploadResume, uploadTemplateResume };
