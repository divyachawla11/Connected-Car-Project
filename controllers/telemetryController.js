const Telemetry = require('../models/telemetry');
const telemetryData = require('../data/telemetryData');
const vehicles = require('../data/vehicles');
const alerts = require('../data/alerts');
const generateAlert = require('../utils/validators');

exports.receiveTelemetry = (req, res) => {
    const { vin, gps, speed, engineStatus, fuelLevel, odometer, diagnostics, timestamp } = req.body;

    if (!vehicles.has(vin)) return res.status(404).json({error: 'Vehicle not registered'});

    const telemetry = new Telemetry(vin, gps, speed, engineStatus, fuelLevel, odometer, diagnostics, timestamp);
    
    if (!telemetryData.has(vin)) telemetryData.set(vin, []);
    telemetryData.get(vin).push(telemetry);

    const generated = generateAlert(telemetry);
    if (generated) alerts.push(generated);

    res.status(201).json({ message: 'Telemetry received' });
};

exports.getLatestTelemetry = (req, res) => {
    const vin = req.params.vin;
    if (!telemetryData.has(vin)) return res.status(404).json({ error: 'No data found' });

    const data = telemetryData.get(vin);
    res.json(data[data.length - 1]);
};

