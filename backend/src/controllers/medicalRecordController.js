import medicalRecordModel from "../models/medicalRecords.js";

//Array de funciones
const medicalRecordController = {};

//SELECT
medicalRecordController.getAllMedicalRecords = async (req, res) => {
  try {
    const medicalRecords = await medicalRecordModel.find();
    return res.status(200).json(medicalRecords);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//INSERT
medicalRecordController.insertMedicalRecord = async (req, res) => {
  try {
    //#1- Solicito los datos a guardar
    const { patient_id, diagnosis, medications, medicalNotes } = req.body;

    const newMedicalRecord = new medicalRecordModel({
      patient_id,
      diagnosis,
      medications,
      medicalNotes,
    });

    //Guardo todo en la base de datos
    await newMedicalRecord.save();

    return res.status(200).json({ message: "Medical record saved" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//ELIMINAR
medicalRecordController.deleteMedicalRecord = async (req, res) => {
  try {
    const medicalRecordDeleted = await medicalRecordModel.findByIdAndDelete(
      req.params.id,
    );

    if (!medicalRecordDeleted) {
      return res.status(404).json({ message: "Medical record not found" });
    }

    return res.status(200).json({ message: "Medical record deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//UPDATE
medicalRecordController.updateMedicalRecord = async (req, res) => {
  try {
    //#1- Solicito los nuevos datos
    const { patient_id, diagnosis, medications, medicalNotes } = req.body;

    //Guardo todo lo actualizado en la base de datos
    const medicalRecordUpdated = await medicalRecordModel.findByIdAndUpdate(
      req.params.id,
      {
        patient_id,
        diagnosis,
        medications,
        medicalNotes,
      },
      { new: true },
    );

    if (!medicalRecordUpdated) {
      return res.status(404).json({ message: "Medical record not found" });
    }

    return res.status(200).json({ message: "Medical record updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default medicalRecordController;
