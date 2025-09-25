const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const WaterSourceSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: uuidv4,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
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
    iot_DeviceID: {
      type: String, // UUID from IoTDevice, not MongoDB _id
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("WaterSource", WaterSourceSchema);
