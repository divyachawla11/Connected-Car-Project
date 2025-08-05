const Vehicle = require('../models/vehicle');
const vehicles = require('../data/vehicles');

exports.createVehicle = (req, res) => {
    const { vin, manufacturer, model, fleetId, owner, status } = req.body;

    if (vehicles.has(vin)) return res.status(400).json({ error: 'Vehicle already exists' });

    const vehicle = new Vehicle(vin, manufacturer, model, fleetId, owner, status);
    vehicles.set(vin, vehicle);

    res.status(201).json(vehicle);
};

exports.listVehicles = (req, res) => {
    const allVehicles = Array.from(vehicles.values());
    res.json(allVehicles);
};

exports.getVehicle = (req, res) => {
    const vin = req.params.vin;
    if (!vehicles.has(vin)) return res.status(404).json({ error: 'Vehicle not found' });

    res.json(vehicles.get(vin));
};

exports.deleteVehicle = (req, res) => {
    const vin = req.params.vin;
    if (!vehicles.has(vin)) return res.status(404).json({ error: 'Vehicle not found' });

    vehicles.delete(vin);
    res.json({ message: 'Vehicle deleted successfully' });
};
