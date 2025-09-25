const WaterSource = require("./waterSources.model");
const IoTDevice = require("../iot_Devices/iot_Devices.model");

// Create Water Source
exports.createWaterSource = async (req, res) => {
  try {
    const { name, location, iot_DeviceID } = req.body;

    let waterSource;

    if (iot_DeviceID) {
      // check if device exists
      const device = await IoTDevice.findOne({ id: iot_DeviceID });
      if (!device) {
        return res.status(404).json({ success: false, message: "IoT device not found" });
      }

      // check if already assigned
      if (device.is_assigned) {
        return res.status(400).json({
          success: false,
          message: "Device is already assigned to another water source",
        });
      }

      // create water source with device
      waterSource = await WaterSource.create({ name, location, iot_DeviceID });

      // update device status
      device.is_assigned = true;
      await device.save();
    } else {
      // create water source without device
      waterSource = await WaterSource.create({ name, location, iot_DeviceID: null });
    }

    res.status(201).json({
      success: true,
      message: "Water source created successfully",
      data: waterSource,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Assign IoT Device to existing water source
exports.assignDeviceToWaterSource = async (req, res) => {
  try {
    const { waterSourceId, deviceId } = req.body;

    if (!waterSourceId || !deviceId) {
      return res.status(400).json({
        success: false,
        message: "Both waterSourceId and deviceId are required",
      });
    }

    // check new device
    const newDevice = await IoTDevice.findOne({ id: deviceId });
    if (!newDevice) {
      return res.status(404).json({ success: false, message: "IoT device not found" });
    }

    if (newDevice.is_assigned) {
      return res.status(400).json({ success: false, message: "Device already assigned" });
    }

    // check water source
    const waterSource = await WaterSource.findOne({ id: waterSourceId });
    if (!waterSource) {
      return res.status(404).json({ success: false, message: "Water source not found" });
    }

    // free old device if exists
    if (waterSource.iot_DeviceID) {
      await IoTDevice.findOneAndUpdate(
        { id: waterSource.iot_DeviceID },
        { is_assigned: false }
      );
    }

    // assign new device
    waterSource.iot_DeviceID = deviceId;
    await waterSource.save();

    newDevice.is_assigned = true;
    await newDevice.save();

    res.status(200).json({
      success: true,
      message: "Device assigned to water source successfully",
      data: {
        waterSourceId: waterSource.id,
        deviceId: newDevice.id,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Water Sources
exports.getAllWaterSources = async (req, res) => {
  try {
    const sources = await WaterSource.find();
    res.status(200).json({ success: true, data: sources });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Water Source by ID
exports.getWaterSourceById = async (req, res) => {
  try {
    const { id } = req.params;
    const source = await WaterSource.findOne({ id });
    if (!source) {
      return res.status(404).json({ success: false, message: "Water source not found" });
    }
    res.status(200).json({ success: true, data: source });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Water Source
exports.updateWaterSource = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updated = await WaterSource.findOneAndUpdate({ id }, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Water source not found" });
    }

    res.status(200).json({
      success: true,
      message: "Water source updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Water Source
exports.deleteWaterSource = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await WaterSource.findOneAndDelete({ id });
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Water source not found" });
    }

    // free the device if assigned
    if (deleted.iot_DeviceID) {
      await IoTDevice.findOneAndUpdate(
        { id: deleted.iot_DeviceID },
        { is_assigned: false }
      );
    }

    res.status(200).json({
      success: true,
      message: "Water source deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
