import patientModel from "../models/patients.js";
import { v2 as cloudinary } from "cloudinary";

//Creo un array de funciones
const patientController = {};

//SELECT
patientController.getPatients = async (req, res) => {
  try {
    const patients = await patientModel.find();
    return res.status(200).json(patients);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//UPDATE
patientController.updatePatients = async (req, res) => {
  try {
    //#1- Solicitar los nuevos datos
    let { name, lastName, email, password, birthDate, phone, address, bloodType, phoneEmergenyContacts } = req.body;
    //VALIDACIONES
    //Sanitizar
    name = name?.trim();
    email = email?.trim();

    //validar campos required
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Fields required" });
    }

    //Logintud de carácteres
    if (name.length < 3 || name.length > 15) {
      return res.status(400).json({ message: "Please insert a valid name" });
    }

    const patientFound = await patientModel.findById(req.params.id);

    if (!patientFound) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const updatedData = {
      name,
      lastName,
      email,
      password,
      birthDate,
      phone,
      address,
      bloodType,
      phoneEmergenyContacts,
    };

    //Si viene una imagen
    if (req.file) {
      if (patientFound.public_id) {
        //Eliminar la imagen anterior
        await cloudinary.uploader.destroy(patientFound.public_id);
      }

      updatedData.profilePhoto = req.file.path;
      updatedData.public_id = req.file.filename;
    }

    //Actualizamos en la base de datos
    const patientUpdated = await patientModel.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true },
    );



    return res.status(200).json({ message: "Patient updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// ELIMINAR
patientController.deletePatient = async (req, res) => {
  try {
    const patientFound = await patientModel.findById(req.params.id);

    if (!patientFound) {
      return res.status(404).json({ message: "Patient not found" });
    }

    if (patientFound.public_id) {
      await cloudinary.uploader.destroy(patientFound.public_id);
    }

    await patientModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({ message: "Patient deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default patientController;
