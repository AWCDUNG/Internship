const getHeartbeat = (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is alive",
    timestamp: new Date().toISOString(),
  });
};

const receiveTemperatureEvent = (req, res) => {
  if (!req.body || !req.body.deviceId || !req.body.temperature) {
    return res.status(400).json({
      error: "Missing required fields",
      message: "Please provide deviceId and temperature in request body"
    });
  }

  const { deviceId, temperature } = req.body;

  console.log("🔥 CẢNH BÁO TỪ THIẾT BỊ:");
  console.log("Device:", deviceId);
  console.log("Temperature:", temperature);

  res.status(200).json({
    received: true,
    message: "Event received by server",
    deviceId,
    temperature
  });
};

const sendControl = (req, res) => {
  if (!req.body || !req.body.deviceId || !req.body.command) {
    return res.status(400).json({
      error: "Missing required fields",
      message: "Please provide deviceId and command in request body"
    });
  }

  const { deviceId, command } = req.body;

  console.log("📡 Lệnh gửi xuống thiết bị:");
  console.log("Device:", deviceId);
  console.log("Command:", command);

  res.status(200).json({
    sent: true,
    deviceId,
    command,
  });
};

module.exports = {
  getHeartbeat,
  receiveTemperatureEvent,
  sendControl
};