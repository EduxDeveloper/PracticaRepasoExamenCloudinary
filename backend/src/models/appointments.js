/*
Campos:
    patient_id
    specialty_id
    date
    time
    reason
    status
*/

import mongoose, { Schema, model } from "mongoose";

const appointmentSchema = new Schema({
    patient_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient"
    },
    specialty_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Specialty"
    },
    date: {type: Date},
    time: {type: String},
    reason: {type: String},
    status: {type: String}
}, {
    timestamps: true,
    strict: false
})

export default model("Appointment", appointmentSchema)
