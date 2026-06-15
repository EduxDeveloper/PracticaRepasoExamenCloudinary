 Guía de Pruebas en Postman - Hospital Rosales API REST

Esta es la guía completa con ejemplos de datos ficticios para poder probar cada uno de los endpoints del backend utilizando Postman. Asegúrate de configurar la URL base como `http://localhost:4000`.

---

## 🏥 1. Gestión de Pacientes (Patients)

### 1.1 Registrar Paciente
- **Método:** `POST`
- **URL:** `/api/registerPatient`
- **Body Type:** `form-data`
- **Campos:**
  - `name` (text): `Juan`
  - `lastName` (text): `Pérez`
  - `email` (text): `juan.perez@example.com`
  - `password` (text): `password123`
  - `birthDate` (text): `1990-05-15`
  - `phone` (text): `7000-1111`
  - `address` (text): `San Salvador, El Salvador`
  - `bloodType` (text): `O+`
  - `phoneEmergenyContacts[0][phone]` (text): `7111-2222`
  - `phoneEmergenyContacts[0][nameEmergencyContact]` (text): `María López`
  - `profilePhoto` (file): *[Selecciona cualquier imagen de tu computadora]*

### 1.2 Verificar Código (Para confirmar registro)
- **Método:** `POST`
- **URL:** `/api/registerPatient/verifyCodeEmail`
- **Body Type:** `raw` (JSON)
```json
{
  "verificationCodeRequest": "1a2b3c" 
}
```
*(Nota: Cambia el valor por el código hexadecimal real enviado a tu correo en el paso anterior)*

### 1.3 Iniciar Sesión (Login)
- **Método:** `POST`
- **URL:** `/api/loginPatients`
- **Body Type:** `raw` (JSON)
```json
{
  "email": "juan.perez@example.com",
  "password": "password123"
}
```

### 1.4 Cerrar Sesión (Logout)
- **Método:** `POST`
- **URL:** `/api/logout`
- **Body Type:** Ninguno

### 1.5 Solicitar Código de Recuperación de Contraseña
- **Método:** `POST`
- **URL:** `/api/recoveryPassword/requestCode`
- **Body Type:** `raw` (JSON)
```json
{
  "email": "juan.perez@example.com"
}
```

### 1.6 Verificar Código de Recuperación
- **Método:** `POST`
- **URL:** `/api/recoveryPassword/verifyCode`
- **Body Type:** `raw` (JSON)
```json
{
  "code": "4f5g6h"
}
```
*(Reemplazar con código recibido)*

### 1.7 Establecer Nueva Contraseña
- **Método:** `POST`
- **URL:** `/api/recoveryPassword/newPassword`
- **Body Type:** `raw` (JSON)
```json
{
  "newPassword": "nueva_password321",
  "confirmNewPassword": "nueva_password321"
}
```

### 1.8 Obtener Pacientes
- **Método:** `GET`
- **URL:** `/api/patients`
- **Body Type:** Ninguno

### 1.9 Actualizar Paciente
- **Método:** `PUT`
- **URL:** `/api/patients/{ID_DEL_PACIENTE}`
- **Body Type:** `form-data`
- **Campos:** *(Mismos que el registro)*
  - `name` (text): `Juan Carlos`
  - `lastName` (text): `Pérez`
  - `email` (text): `juan.perez@example.com`
  - `password` (text): `password123`
  - `birthDate` (text): `1990-05-15`
  - `phone` (text): `7000-1111`
  - `address` (text): `Santa Tecla`
  - `bloodType` (text): `O+`
  - `phoneEmergenyContacts[0][phone]` (text): `7111-2222`
  - `phoneEmergenyContacts[0][nameEmergencyContact]` (text): `María López`
  - `profilePhoto` (file): *[Selecciona una nueva imagen o deja el campo vacío]*

### 1.10 Eliminar Paciente
- **Método:** `DELETE`
- **URL:** `/api/patients/{ID_DEL_PACIENTE}`
- **Body Type:** Ninguno

---

## ⚕️ 2. Especialidades Médicas (Specialties)

### 2.1 Obtener Especialidades
- **Método:** `GET`
- **URL:** `/api/specialties`
- **Body Type:** Ninguno

### 2.2 Agregar Especialidad
- **Método:** `POST`
- **URL:** `/api/specialties`
- **Body Type:** `raw` (JSON)
```json
{
  "specialtyName": "Cardiología",
  "description": "Especialidad encargada de tratar las enfermedades del corazón.",
  "isAviable": true
}
```

### 2.3 Actualizar Especialidad
- **Método:** `PUT`
- **URL:** `/api/specialties/{ID_DE_ESPECIALIDAD}`
- **Body Type:** `raw` (JSON)
```json
{
  "specialtyName": "Pediatría",
  "description": "Atención médica a niños y adolescentes.",
  "isAviable": false
}
```

### 2.4 Eliminar Especialidad
- **Método:** `DELETE`
- **URL:** `/api/specialties/{ID_DE_ESPECIALIDAD}`
- **Body Type:** Ninguno

---

## 📅 3. Citas (Appointments)

### 3.1 Obtener Citas
- **Método:** `GET`
- **URL:** `/api/appointments`
- **Body Type:** Ninguno

### 3.2 Agregar Cita
- **Método:** `POST`
- **URL:** `/api/appointments`
- **Body Type:** `raw` (JSON)
```json
{
  "patient_id": "COPIA_UN_ID_DE_PACIENTE_AQUI",
  "specialty_id": "COPIA_UN_ID_DE_ESPECIALIDAD_AQUI",
  "date": "2026-06-25",
  "time": "14:30",
  "reason": "Dolor persistente en el pecho.",
  "status": "Pendiente"
}
```

### 3.3 Actualizar Cita
- **Método:** `PUT`
- **URL:** `/api/appointments/{ID_DE_LA_CITA}`
- **Body Type:** `raw` (JSON)
```json
{
  "patient_id": "COPIA_UN_ID_DE_PACIENTE_AQUI",
  "specialty_id": "COPIA_UN_ID_DE_ESPECIALIDAD_AQUI",
  "date": "2026-06-26",
  "time": "10:00",
  "reason": "Revisión general.",
  "status": "Completada"
}
```

### 3.4 Eliminar Cita
- **Método:** `DELETE`
- **URL:** `/api/appointments/{ID_DE_LA_CITA}`
- **Body Type:** Ninguno

---

## 📂 4. Expedientes Clínicos (Medical Records)

### 4.1 Obtener Expedientes
- **Método:** `GET`
- **URL:** `/api/medicalRecords`
- **Body Type:** Ninguno

### 4.2 Agregar Expediente
- **Método:** `POST`
- **URL:** `/api/medicalRecords`
- **Body Type:** `raw` (JSON)
```json
{
  "patient_id": "COPIA_UN_ID_DE_PACIENTE_AQUI",
  "diagnosis": "Hipertensión arterial",
  "medications": [
    { "medicineName": "Losartán 50mg" },
    { "medicineName": "Aspirina 100mg" }
  ],
  "medicalNotes": "Se recomienda dieta baja en sodio y realizar ejercicios diarios de 30 min."
}
```

### 4.3 Actualizar Expediente
- **Método:** `PUT`
- **URL:** `/api/medicalRecords/{ID_DEL_EXPEDIENTE}`
- **Body Type:** `raw` (JSON)
```json
{
  "patient_id": "COPIA_UN_ID_DE_PACIENTE_AQUI",
  "diagnosis": "Asma crónica",
  "medications": [
    { "medicineName": "Salbutamol Inhalador" }
  ],
  "medicalNotes": "El paciente presenta mejoría, debe seguir usando el inhalador ante crisis."
}
```

### 4.4 Eliminar Expediente
- **Método:** `DELETE`
- **URL:** `/api/medicalRecords/{ID_DEL_EXPEDIENTE}`
- **Body Type:** Ninguno

---

## 🔬 5. Equipos Médicos (Medical Equipment)

### 5.1 Obtener Equipos
- **Método:** `GET`
- **URL:** `/api/medicalEquipment`
- **Body Type:** Ninguno

### 5.2 Agregar Equipo Médico
- **Método:** `POST`
- **URL:** `/api/medicalEquipment`
- **Body Type:** `form-data`
- **Campos:**
  - `equipmentName` (text): `Desfibrilador Externo Automático`
  - `description` (text): `Equipo portátil para emergencias cardíacas.`
  - `brand` (text): `Philips`
  - `equipmentModel` (text): `HeartStart FRx`
  - `purchaseDate` (text): `2025-01-10`
  - `maintenanceDate` (text): `2026-10-15`
  - `location` (text): `Sala de Urgencias - Piso 1`
  - `status` (text): `En estado óptimo`
  - `isAvailable` (text): `true`
  - `image` (file): *[Selecciona una imagen representativa]*

### 5.3 Actualizar Equipo Médico
- **Método:** `PUT`
- **URL:** `/api/medicalEquipment/{ID_DEL_EQUIPO}`
- **Body Type:** `form-data`
- **Campos:**
  - `equipmentName` (text): `Monitor de Signos Vitales`
  - `description` (text): `Monitor multiparamétrico para UCI.`
  - `brand` (text): `GE Healthcare`
  - `equipmentModel` (text): `B40 Patient Monitor`
  - `purchaseDate` (text): `2024-11-20`
  - `maintenanceDate` (text): `2026-05-10`
  - `location` (text): `Unidad de Cuidados Intensivos - Piso 3`
  - `status` (text): `En reparación`
  - `isAvailable` (text): `false`
  - `image` (file): *[Selecciona una nueva imagen o deja el campo vacío]*

### 5.4 Eliminar Equipo Médico
- **Método:** `DELETE`
- **URL:** `/api/medicalEquipment/{ID_DEL_EQUIPO}`
- **Body Type:** Ninguno
