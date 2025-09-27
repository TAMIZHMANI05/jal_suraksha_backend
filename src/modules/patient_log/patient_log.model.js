const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const patientLogSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: () => uuidv4(),
      unique: true,
      required: true,
    },
    patient_id: {
      type: String,
      required: true,
    },
    location: {
      lat: {
        type: Number,
        required: true,
      },
      long: {
        type: Number,
        required: true,
      },
    },
    reported_by: {
      type: String,
      required: true,
    },
    symptoms: {
      type: [String],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PatientLog", patientLogSchema);
