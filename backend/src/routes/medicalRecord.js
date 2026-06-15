import express from "express";
import medicalRecordController from "../controllers/medicalRecordController.js";

const router = express.Router();

router.route("/")
  .get(medicalRecordController.getAllMedicalRecords)
  .post(medicalRecordController.insertMedicalRecord);

router.route("/:id")
  .put(medicalRecordController.updateMedicalRecord)
  .delete(medicalRecordController.deleteMedicalRecord);

export default router;
