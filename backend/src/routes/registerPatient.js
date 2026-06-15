import express from "express";
import registerPatientController from "../controllers/registerPatientController.js";
import upload from "../utils/CloudinaryConfig.js";

const router = express.Router();

router.route("/").post(upload.single("profilePhoto"), registerPatientController.register);
router.route("/verifyCodeEmail").post(registerPatientController.verifyCode);

export default router;
