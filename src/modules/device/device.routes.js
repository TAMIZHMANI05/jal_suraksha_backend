const express = require("express");
const {
  createDevice,
  getAllDevices,
  getDevicesByModel,
  updateDevice,
  deleteDevice,
  getDeviceLogs,
  logData,
  getDeviceById,
} = require("./device.controllers");

const router = express.Router();

router.post("/", createDevice);
router.get("/", getAllDevices);
router.get("/:id",getDeviceById);
router.get("/model/:model", getDevicesByModel);
router.put("/:id", updateDevice);
router.delete("/:id", deleteDevice);

module.exports = router;
