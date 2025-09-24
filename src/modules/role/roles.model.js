const mongoose = require("mongoose");

const roleSchema = mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    }
  },
  { timestamps: true, versionKey: false }
);

const Role = mongoose.model("Role", roleSchema);
module.exports = Role;