/*
Campos:
    specialtyName
    description
    isAviable
*/

import { Schema, model } from "mongoose";

const specialtySchema = new Schema({
    specialtyName: {type: String},
    description: {type: String},
    isAviable: {type: Boolean}
}, {
    timestamps: true,
    strict: false
})

export default model("Specialty", specialtySchema)
