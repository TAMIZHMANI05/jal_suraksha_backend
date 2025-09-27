const IoTDevice = require("./device.model");
const DeviceLog = require("../device_log/device_log.model");

// Create IoT Device
exports.createDevice = async (req, res) => {
  try {
    const { model } = req.body;

    // Explicitly set is_assigned = false when creating
    const newDevice = await IoTDevice.create({
      model
    });

    res.status(201).json({
      success: true,
      message: "IoT Device created successfully",
      data: newDevice,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Devices
exports.getAllDevices = async (req, res) => {
  try {
    const devices = await IoTDevice.find({});
    res.status(200).json({ success: true, data: devices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Devices by Model
exports.getDevicesByModel = async (req, res) => {
  try {
    const { model } = req.params;
    const devices = await IoTDevice.find({ model }, "id status is_assigned");

    if (!devices.length) {
      return res
        .status(404)
        .json({ success: false, message: "No devices found for this model" });
    }

    res.status(200).json({ success: true, data: devices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Device
exports.updateDevice = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedDevice = await IoTDevice.findOneAndUpdate({ id }, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedDevice) {
      return res
        .status(404)
        .json({ success: false, message: "Device not found" });
    }

    res.status(200).json({
      success: true,
      message: "Device updated successfully",
      data: updatedDevice,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Device
exports.deleteDevice = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedDevice = await IoTDevice.findOneAndDelete({ id });
    if (!deletedDevice) {
      return res
        .status(404)
        .json({ success: false, message: "Device not found" });
    }

    res.status(200).json({
      success: true,
      message: "Device deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDeviceById = async (req, res) => {
  try {
    const { id } = req.params;
    const device = await IoTDevice.findOne({ id });
    if (!device) {
      return res
        .status(404)
        .json({ success: false, message: "Device not found" });
    }
    res.status(200).json({ success: true, data: device });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
