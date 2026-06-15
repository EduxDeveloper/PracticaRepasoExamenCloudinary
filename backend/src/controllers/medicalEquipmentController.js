import medicalEquipmentModel from "../models/medicalEquipment.js";

import { v2 as cloudinary } from "cloudinary";

//Array de funciones
const medicalEquipmentController = {};

//SELECT
medicalEquipmentController.getAllMedicalEquipment = async (req, res) => {
  try {
    const medicalEquipment = await medicalEquipmentModel.find();
    return res.status(200).json(medicalEquipment);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//INSERT
medicalEquipmentController.insertMedicalEquipment = async (req, res) => {
  try {
    //#1- Solicito los datos a guardar
    const { equipmentName, description, brand, equipmentModel, purchaseDate, maintenanceDate, location, status, isAvailable } = req.body;

    const newMedicalEquipment = new medicalEquipmentModel({
      equipmentName,
      description,
      brand,
      equipmentModel,
      purchaseDate,
      maintenanceDate,
      location,
      image: req.file.path,
      public_id: req.file.filename,
      status,
      isAvailable,
    });

    //Guardo todo en la base de datos
    await newMedicalEquipment.save();

    return res.status(200).json({ message: "Medical equipment saved" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//ELIMINAR
medicalEquipmentController.deleteMedicalEquipment = async (req, res) => {
  try {
    //Buscamos cual es el equipo a eliminar
    const equipmentFound = await medicalEquipmentModel.findById(req.params.id);

    //Eliminar la imagen de Cloudinary
    await cloudinary.uploader.destroy(equipmentFound.public_id);

    //Eliminar de la base de datos
    const equipmentDeleted = await medicalEquipmentModel.findByIdAndDelete(
      req.params.id,
    );

    if (!equipmentDeleted) {
      return res.status(404).json({ message: "Medical equipment not found" });
    }

    return res.status(200).json({ message: "Medical equipment deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//UPDATE
medicalEquipmentController.updateMedicalEquipment = async (req, res) => {
  try {
    //#1- Solicito los nuevos datos
    const { equipmentName, description, brand, equipmentModel, purchaseDate, maintenanceDate, location, status, isAvailable } = req.body;

    //Identificar que equipo voy a actualizar
    const equipmentFound = await medicalEquipmentModel.findById(req.params.id);

    const updatedData = {
      equipmentName,
      description,
      brand,
      equipmentModel,
      purchaseDate,
      maintenanceDate,
      location,
      status,
      isAvailable,
    };

    //Si viene una imagen
    if (req.file) {
      //Eliminar la imagen anterior
      await cloudinary.uploader.destroy(equipmentFound.public_id);

      updatedData.image = req.file.path;
      updatedData.public_id = req.file.filename;
    }

    //Guardo todo lo actualizado en la base de datos
    await medicalEquipmentModel.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    return res.status(200).json({ message: "Medical equipment updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default medicalEquipmentController;
