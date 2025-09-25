const express = require("express");
const {
  createWaterSource,
  assignDeviceToWaterSource,
  getAllWaterSources,
  getWaterSourceById,
  updateWaterSource,
  deleteWaterSource,
} = require("./waterSources.controllers");
console.log({
  createWaterSource,
  assignDeviceToWaterSource,
  getAllWaterSources,
  getWaterSourceById,
  updateWaterSource,
  deleteWaterSource,
});

const router = express.Router();

router.post("/", createWaterSource);
router.post("/assign", assignDeviceToWaterSource); // assign existing device
router.get("/", getAllWaterSources);
router.get("/:id", getWaterSourceById);
router.put("/:id", updateWaterSource);
router.delete("/:id", deleteWaterSource);

module.exports = router;
