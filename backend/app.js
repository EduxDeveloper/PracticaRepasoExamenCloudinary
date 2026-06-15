import express from "express";
import patientRoutes from "./src/routes/patient.js";
import registerPatientRoutes from "./src/routes/registerPatient.js";
import loginPatientRoutes from "./src/routes/loginPatient.js";
import logoutRoute from "./src/routes/logout.js";
import recoveryPasswordRoutes from "./src/routes/recoveryPassword.js";
import specialtyRoutes from "./src/routes/specialty.js";
import appointmentRoutes from "./src/routes/appointment.js";
import medicalRecordRoutes from "./src/routes/medicalRecord.js";
import medicalEquipmentRoutes from "./src/routes/medicalEquipment.js";
import cookieParser from "cookie-parser";
import cors from "cors";

//Creo una constante que es igual a
//la libreria Express
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    //permitir el envío de cookies y credenciales
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use("/api/patients", patientRoutes);
app.use("/api/registerPatient", registerPatientRoutes);
app.use("/api/loginPatients", loginPatientRoutes);
app.use("/api/logout", logoutRoute);
app.use("/api/recoveryPassword", recoveryPasswordRoutes);
app.use("/api/specialties", specialtyRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medicalRecords", medicalRecordRoutes);
app.use("/api/medicalEquipment", medicalEquipmentRoutes);

export default app;
