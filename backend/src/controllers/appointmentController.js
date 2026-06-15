import appointmentModel from "../models/appointments.js";

//Array de funciones
const appointmentController = {};

//SELECT
appointmentController.getAllAppointments = async (req, res) => {
  try {
    const appointments = await appointmentModel.find();
    return res.status(200).json(appointments);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//INSERT
appointmentController.insertAppointment = async (req, res) => {
  try {
    //#1- Solicito los datos a guardar
    const { patient_id, specialty_id, date, time, reason, status } = req.body;

    const newAppointment = new appointmentModel({
      patient_id,
      specialty_id,
      date,
      time,
      reason,
      status,
    });

    //Guardo todo en la base de datos
    await newAppointment.save();

    return res.status(200).json({ message: "Appointment saved" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//ELIMINAR
appointmentController.deleteAppointment = async (req, res) => {
  try {
    const appointmentDeleted = await appointmentModel.findByIdAndDelete(
      req.params.id,
    );

    if (!appointmentDeleted) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    return res.status(200).json({ message: "Appointment deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//UPDATE
appointmentController.updateAppointment = async (req, res) => {
  try {
    //#1- Solicito los nuevos datos
    const { patient_id, specialty_id, date, time, reason, status } = req.body;

    //Guardo todo lo actualizado en la base de datos
    const appointmentUpdated = await appointmentModel.findByIdAndUpdate(
      req.params.id,
      {
        patient_id,
        specialty_id,
        date,
        time,
        reason,
        status,
      },
      { new: true },
    );

    if (!appointmentUpdated) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    return res.status(200).json({ message: "Appointment updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default appointmentController;
