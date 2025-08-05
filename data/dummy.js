const vehicles = require('./vehicles');
const Vehicle = require('../models/vehicle');
const telemetryData = require('./telemetryData');
const Telemetry = require('../models/telemetry');

function loadDummyVehicles() {
    const dummyVehicles = [
        new Vehicle('VIN123', 'Tesla', 'Model 3', 'Corporate', 'John Doe', 'Active'),
        new Vehicle('VIN456', 'BMW', 'X5', 'Rental', 'RentACar Inc.', 'Active'),
        new Vehicle('VIN789', 'Ford', 'F-150', 'Personal', 'Alice Smith', 'Maintenance')
    ];

    dummyVehicles.forEach(vehicle => {
        vehicles.set(vehicle.vin, vehicle);
    });
}

function loadDummyTelemetry() {
    const now = new Date();

    const dummyTelemetry = [
        new Telemetry('VIN123', { lat: 12.97, lng: 77.59 }, 80, 'On', 60, 10500, [], now.toISOString()),
        new Telemetry('VIN456', { lat: 28.61, lng: 77.20 }, 130, 'On', 10, 45000, [], now.toISOString()),
        new Telemetry('VIN789', { lat: 19.07, lng: 72.87 }, 0, 'Off', 50, 9000, [], now.toISOString())
    ];

    dummyTelemetry.forEach(entry => {
        if (!telemetryData.has(entry.vin)) telemetryData.set(entry.vin, []);
        telemetryData.get(entry.vin).push(entry);
    });
}

module.exports = {
    loadDummyVehicles,
    loadDummyTelemetry
};
