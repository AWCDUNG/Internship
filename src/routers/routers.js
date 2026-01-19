const express = require('express');
const { getHeartbeat, receiveTemperatureEvent, sendControl } = require('../controllers/controller.js');

const router = express.Router();

router.get("/", getHeartbeat);
router.post("/temperature-event", receiveTemperatureEvent);
router.post("/control", sendControl);

module.exports = router;