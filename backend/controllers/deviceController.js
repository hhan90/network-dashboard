// backend/controllers/deviceController.js
// Controller functions for devices.
// Each function handles request validation / logic and sends a JSON response.

const Device = require("../models/Device");
const validateIP = require("../utils/validateIP");
const ping = require("ping");

// CRUD Operations

// Get all devices
exports.getDevices = async (req, res) => {
  const devices = await Device.find();
  res.json(devices);
};

// Add a device
exports.addDevice = async (req, res) => {
  const { name, ip } = req.body;
  if (!validateIP(ip)) {
    return res.status(400).json({ message: "Invalid IP address" });
  }
  const device = new Device({ name, ip });
  await device.save();
  res.json(device);
};

// Update a device
exports.updateDevice = async (req, res) => {
  const { id } = req.params;
  const { name, ip } = req.body;
  if (ip && !validateIP(ip)) {
    return res.status(400).json({ message: "Invalid IP address" });
  }
  const device = await Device.findByIdAndUpdate(
    id,
    { name, ip },
    { new: true }
  );
  res.json(device);
};

// Delete a device
exports.deleteDevice = async (req, res) => {
  const { id } = req.params;
  await Device.findByIdAndDelete(id);
  res.json({ message: "Device deleted" });
};

// Check status of a single device
const checkDeviceStatus = async (device) => {
  try {
    const res = await ping.promise.probe(device.ip, { timeout: 2 });
    device.status = res.alive ? "online" : "offline";
    await device.save();
  } catch {
    device.status = "offline";
    await device.save();
  }
};

// Update status for all devices (periodic)
exports.updateAllStatuses = async () => {
  const devices = await Device.find();
  for (const device of devices) {
    await checkDeviceStatus(device);
  }
};
