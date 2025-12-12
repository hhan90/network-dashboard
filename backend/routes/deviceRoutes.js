// backend/routes/deviceRoutes.js
// Express routes for device endpoints.

const express = require('express');
const router = express.Router();
const deviceController = require("../controllers/deviceController");

// CRUD
router.get("/devices", deviceController.getDevices);
router.post("/devices", deviceController.addDevice);
router.put("/devices/:id", deviceController.updateDevice);
router.delete("/devices/:id", deviceController.deleteDevice);

module.exports = router;
