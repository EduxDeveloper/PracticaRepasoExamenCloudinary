import specialtyModel from "../models/specialties.js";

//Array de funciones
const specialtyController = {};

//SELECT
specialtyController.getAllSpecialties = async (req, res) => {
  try {
    const specialties = await specialtyModel.find();
    return res.status(200).json(specialties);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//INSERT
specialtyController.insertSpecialty = async (req, res) => {
  try {
    //#1- Solicito los datos
    const { specialtyName, description, isAviable } = req.body;

    const newSpecialty = new specialtyModel({
      specialtyName,
      description,
      isAviable,
    });

    await newSpecialty.save();

    return res.status(200).json({ message: "Specialty saved" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//ACTUALIZAR
specialtyController.updateSpecialty = async (req, res) => {
  try {
    //#1-Solicito los nuevos datos
    const { specialtyName, description, isAviable } = req.body;

    const updatedData = {
      specialtyName,
      description,
      isAviable,
    };

    //Actualizamos los valores en la base de datos
    await specialtyModel.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    return res.status(200).json({ message: "Specialty updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//ELIMINAR
specialtyController.deleteSpecialty = async (req, res) => {
  try {
    //Eliminar el registro de la base de datos
    const specialtyDeleted = await specialtyModel.findByIdAndDelete(req.params.id);

    if (!specialtyDeleted) {
      return res.status(404).json({ message: "Specialty not found" });
    }

    return res.status(200).json({ message: "Specialty deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default specialtyController;
