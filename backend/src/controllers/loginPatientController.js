import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";

import { config } from "../../config.js";

import patientModel from "../models/patients.js";

//Array de funciones
const loginPatientController = {};

loginPatientController.login = async (req, res) => {
  try {
    //#1- Solicitar los datos
    const { email, password } = req.body;

    //Verificar si el correo existe en la base de datos
    const patientFound = await patientModel.findOne({ email });

    //Si no existe el correo
    if (!patientFound) {
      return res.status(400).json({ message: "Patient not found" });
    }

    //Verificamos que la cuenta no esté bloqueada
    if (patientFound.timeOut && patientFound.timeOut > Date.now()) {
      return res.status(403).json({ message: "Blocked account" });
    }

    //Validar la contraseña
    const isMatch = await bcrypt.compare(password, patientFound.password);

    //Si la contraseña está incorrecta
    if (!isMatch) {
      //Sumar 1 a la cantidad de intentos fallidos
      patientFound.loginAttemps = (patientFound.loginAttemps || 0) + 1;

      if (patientFound.loginAttemps >= 5) {
        patientFound.timeOut = Date.now() + 5 * 60 * 1000;
        patientFound.loginAttemps = 0;

        await patientFound.save();

        return res
          .status(403)
          .json({ message: "Blocked account for many attemps" });
      }

      await patientFound.save();

      return res.status(401).json({ message: "Wrong password" });
    }

    //Reseteamos intentos si el login es correcto
    patientFound.loginAttemps = 0;
    patientFound.timeOut = null;

    //Generar el token
    const token = jsonwebtoken.sign(
      //#1- ¿que vamos a guardar?
      { id: patientFound._id, userType: "patient" },
      //#2- secret key
      config.JWT.secret,
      //#3- Cuando expira
      { expiresIn: "30d" },
    );

    //El token lo guardamos en una cokie
    res.cookie("authCookie", token, {maxAge: 30 * 24 * 60 * 60 * 1000});

    return res.status(200).json({ message: "Login successfully" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default loginPatientController;
