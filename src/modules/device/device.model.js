const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const DeviceSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: () => uuidv4(),
      unique: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "maintenance"],
      default: "active",
    },
    is_assigned: {
      type: Boolean,
      default: false, // new field
    },
    log_id: {
      type: String,
      default: null
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("IotDevice", DeviceSchema);
