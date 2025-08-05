const Alert = require('../models/alert');

function generateAlert(telemetry) {
    const { vin, speed, fuelLevel, timestamp } = telemetry;

    if (speed > 120) {
        return new Alert('SpeedViolation', vin, 'High', timestamp, `Speed exceeded: ${speed} km/h`);
    }

    if (fuelLevel < 15) {
        return new Alert('LowFuel', vin, 'Medium', timestamp, `Low fuel level: ${fuelLevel}%`);
    }

    return null;
}


module.exports = generateAlert;



const lastAlertSent = new Map(); 
const ALERT_THRESHOLD_MS = 5 * 60 * 1000; 
function shouldSendAlert(vehicleId) {
    const now = Date.now();
    const lastSent = lastAlertSent.get(vehicleId);

    if (!lastSent || now - lastSent > ALERT_THRESHOLD_MS) {
        lastAlertSent.set(vehicleId, now);
        return true;
    }

    return false; 
}
const SPEED_SPIKE_THRESHOLD = 50;

function isSpike(currSpeed, prevSpeed) {
    return Math.abs(currSpeed - prevSpeed) >= SPEED_SPIKE_THRESHOLD;
}

