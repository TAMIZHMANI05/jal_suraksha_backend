const DeviceLog = require('./device_log.model');
const Device = require('../device/device.model');
const WaterSource = require('../waterSource/waterSources.model');
const { sendAlertEmail } = require('../../utils/mail');

exports.getLogById = async (req, res) => {
    try {
        const { id } = req.params;
        const log = await DeviceLog.findOne({ id });
        if (!log) {
            return res.status(404).json({ success: false, message: "Log not found" });
        }
        return res.status(200).json({ success: true, data: log });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

exports.getDeviceLogs = async (req, res) => {
  try {
    const { id } = req.params;
    const logs = await DeviceLog.find({device_id: id}).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, logs });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

exports.logData = async (req, res) => {
  try {
    const { id } = req.params;
    const { tds, temperature, color, turbidity } = req.body;
    const device = await Device.findOne({ id });
    if (!device) {
      return res
        .status(404)
        .json({ success: false, message: "Device not found" });
    }
    const log = await DeviceLog.create({
      device_id: device.id,
      tds,
      temperature,
      color,
      turbidity,
    });
    device.log_id = log.id;
    await device.save();

    // Trigger alert if thresholds are exceeded
    if (tds > 400 || temperature > 35 || turbidity > 5) {
      const waterSource = await WaterSource.findOne({ device_id: id });
      const deviceName = waterSource ? `${waterSource.name} (${device.model})` : device.model;
      
      // Send email in background (non-blocking)
      sendAlertEmail(deviceName, { tds, temperature, turbidity }).catch(err => 
        console.error(`[Alert] Failed to send email for ${deviceName}:`, err.message)
      );
    }

    return res
      .status(201)
      .json({ success: true, message: "Log created successfully", log });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
