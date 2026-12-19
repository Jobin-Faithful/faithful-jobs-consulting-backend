const router = require("express").Router();
const { authMiddleware } = require("../../middlewares/auth.middleware");
const resumeController = require("./resume.controller");
const { uploadResume, uploadTemplateResume } = require("./resume.upload");

router.post("/", uploadResume, resumeController.saveUserResume);
router.post("/template", authMiddleware("employee"), uploadTemplateResume, resumeController.saveTemplateResume);
router.get("/", authMiddleware("employee"), resumeController.fetchbyUserid);
router.get("/template", authMiddleware("employee"), resumeController.fetchTemplateResume);

module.exports = router;
