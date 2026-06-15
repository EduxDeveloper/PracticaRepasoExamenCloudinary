/*
Campos:
    patient_id
    diagnosis
    medications: [{ medicineName }]
    medicalNotes
*/

import mongoose, { Schema, model } from "mongoose";

const medicalRecordSchema = new Schema({
    patient_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient"
    },
    diagnosis: {type: String},
    medications: [
        {
            medicineName: {type: String}
        }
    ],
    medicalNotes: {type: String}
}, {
    timestamps: true,
    strict: false
})

export default model("MedicalRecord", medicalRecordSchema)
