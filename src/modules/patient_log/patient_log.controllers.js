const PatientLog = require("./patient_log.model");

exports.createPatientLog = async (req, res) => {
  try {
    const { patient_id, location, reported_by, symptoms } = req.body;
    const newPatientLog = new PatientLog({
      patient_id,
      location,
      reported_by,
      symptoms,
    });
    await newPatientLog.save();
    res.status(201).json(newPatientLog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllPatientLogs = async (req, res) => {
  try {
    const patientLogs = await PatientLog.find();
    res.status(200).json(patientLogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
