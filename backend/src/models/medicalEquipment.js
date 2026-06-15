/*
Campos:
    equipmentName
    description
    brand
    model
    purchaseDate
    maintenanceDate
    location
    image
    public_id
    status
    isAvailable
*/

import { Schema, model } from "mongoose";

const medicalEquipmentSchema = new Schema({
    equipmentName: {type: String},
    description: {type: String},
    brand: {type: String},
    equipmentModel: {type: String},
    purchaseDate: {type: Date},
    maintenanceDate: {type: Date},
    location: {type: String},
    image: {type: String},
    public_id: {type: String},
    status: {type: String},
    isAvailable: {type: Boolean}
}, {
    timestamps: true,
    strict: false
})

export default model("MedicalEquipment", medicalEquipmentSchema)
