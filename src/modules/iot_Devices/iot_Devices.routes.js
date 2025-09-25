const express = require("express");
const {
  createDevice,
  getAllDevices,
  getDevicesByModel,
  updateDevice,
  deleteDevice,
} = require("./iot_Devices.controllers");

const router = express.Router();

router.post("/", createDevice);
router.get("/", getAllDevices);
router.get("/model/:model", getDevicesByModel);
router.put("/:id", updateDevice);
router.delete("/:id", deleteDevice);

module.exports = router;
