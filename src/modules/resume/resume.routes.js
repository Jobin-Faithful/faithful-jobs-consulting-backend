const router = require("express").Router();
const { authMiddleware } = require("../../middlewares/auth.middleware");
const resumeController = require("./resume.controller");
const { uploadResume } = require("./resume.upload");

router.post("/", uploadResume, resumeController.create);
router.get("/", resumeController.listMine);

module.exports = router;
