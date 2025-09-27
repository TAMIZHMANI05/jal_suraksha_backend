const express = require("express");
const {
  createPatientLog,
  getAllPatientLogs,
} = require("./patient_log.controllers");

const router = express.Router();

router.post("/", createPatientLog);
router.get("/", getAllPatientLogs);

module.exports = router;
