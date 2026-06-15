# Orden de Copiado para la Evaluación 📋

Para tu examen de mañana, este es el orden exacto y lógico en el que debes copiar tu código. He filtrado los módulos para que **solo** copies los requeridos por tus condiciones:
- **Cloudinary** (Pacientes, Equipos Médicos)
- **Arrays** (Contactos de Emergencia en Pacientes, Medicamentos en Expedientes)
- **Llaves Foráneas / Referencias** (Citas, Expedientes)
- **Procesos complejos** (Register, Login, Recovery Password en Pacientes)

> **OJO:** He excluido los CRUDs simples que no usan imágenes ni arrays (como el CRUD de Especialidades), excepto su modelo, el cual es necesario para que funcione la llave foránea de Citas.

---

## Paso 1: Dependencias y Configuraciones Base ⚙️
Lo primero siempre es configurar el entorno.

1. **`package.json`**: Asegúrate de tener dependencias como `multer`, `multer-storage-cloudinary`, `cloudinary`, `nodemailer`, `jsonwebtoken`, `bcryptjs`.
2. **`.env`**: Tus variables de entorno (JWT, Email de Recovery, Cloudinary).
3. **`config.js`**: Importación de tus variables de entorno.
4. **`database.js`**: Tu conexión a MongoDB.
5. **`app.js`** y **`index.js`**: La inicialización del servidor de Express y la importación de las rutas.

---

## Paso 2: Utilidades (Middlewares) 🛠️
Antes de los controladores, necesitas las herramientas para subida de archivos.

1. **`src/utils/CloudinaryConfig.js`**: La configuración de Multer y Cloudinary.

---

## Paso 3: Modelos (Schemas de Base de Datos) 🗄️
Debes definir las estructuras y las llaves foráneas antes de crear la lógica. Copia los modelos en este orden:

1. **`src/models/patients.js`**: (Tiene Array de `phoneEmergenyContacts` y campos de Login/Timeout/Cloudinary).
2. **`src/models/specialties.js`**: (*Solo el modelo* es obligatorio copiarlo para que funcione la llave foránea de la cita).
3. **`src/models/appointments.js`**: (Tiene llaves foráneas a `Patient` y `Specialty`).
4. **`src/models/medicalRecords.js`**: (Tiene llave foránea a `Patient` y Array de `medications`).
5. **`src/models/medicalEquipment.js`**: (Tiene soporte para imágenes de Cloudinary).

---

## Paso 4: Controladores (La lógica de los endpoints) 🧠
AQUÍ ESTÁ LA CARNE DEL PROYECTO. Cópialos en este orden para no perderte:

### Módulo de Pacientes (El más complejo)
1. **`src/controllers/registerPatientController.js`**: Registro con Nodemailer, guardado de imagen en Cloudinary y Token.
2. **`src/controllers/loginPatientController.js`**: Login con validación de intentos (`loginAttemps`) y bloqueo (`timeOut`).
3. **`src/controllers/recoveryPasswordController.js`**: Solicitud de código, validación y cambio de contraseña.
4. **`src/controllers/logoutController.js`**: Limpieza de cookies.
5. **`src/controllers/patientController.js`**: CRUD de paciente (incluye borrar o actualizar foto en Cloudinary).

### Módulo de Citas (Llaves Foráneas)
6. **`src/controllers/appointmentController.js`**: Uso directo de `patient_id` y `specialty_id`.

### Módulo de Expedientes Clínicos (Llaves Foráneas + Arrays)
7. **`src/controllers/medicalRecordController.js`**: Inserción del array de medicamentos referenciado a un paciente.

### Módulo de Equipos Médicos (Cloudinary)
8. **`src/controllers/medicalEquipmentController.js`**: Subida, actualización y eliminación de imágenes directas a Cloudinary.

---

## Paso 5: Rutas (Endpoints) 🛣️
Finalmente, expón los controladores a través de Express. *No olvides importar `upload` (multer) en los que llevan imagen.*

1. **`src/routes/registerPatient.js`**: (Usa `upload.single("profilePhoto")`).
2. **`src/routes/loginPatient.js`**
3. **`src/routes/recoveryPassword.js`**
4. **`src/routes/logout.js`**
5. **`src/routes/patient.js`**: (Usa `upload.single("profilePhoto")` en el PUT).
6. **`src/routes/appointment.js`**
7. **`src/routes/medicalRecord.js`**
8. **`src/routes/medicalEquipment.js`**: (Usa `upload.single("image")` en POST y PUT).

---
¡Mucho éxito en tu evaluación! Con esto tendrás claro qué archivos importan, por qué, y en qué orden lógico construir tu backend.
