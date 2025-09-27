const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const deviceLogSchema = mongoose.Schema(
  {
    id: {
      type: String,
      default: () => uuidv4(),
      unique: true,
    },
    device_id: {
      type: String,
    },
    tds: {
      type: Number,
    },
    temperature: {
      type: Number,
    },
    color: {
      type: String,
    },
    turbidity: {
      type: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Device_log", deviceLogSchema);
