import express from "express";
import medicalEquipmentController from "../controllers/medicalEquipmentController.js";
import upload from "../utils/CloudinaryConfig.js";

const router = express.Router();

router.route("/")
  .get(medicalEquipmentController.getAllMedicalEquipment)
  .post(upload.single("image"), medicalEquipmentController.insertMedicalEquipment);

router.route("/:id")
  .put(upload.single("image"), medicalEquipmentController.updateMedicalEquipment)
  .delete(medicalEquipmentController.deleteMedicalEquipment);

export default router;
