class Telemetry {
    constructor(vin, gps, speed, engineStatus, fuelLevel, odometer, diagnostics, timestamp) {
        this.vin = vin;
        this.gps = gps; // { lat, lng }
        this.speed = speed;
        this.engineStatus = engineStatus;
        this.fuelLevel = fuelLevel;
        this.odometer = odometer;
        this.diagnostics = diagnostics;
        this.timestamp = timestamp;
    }
}

module.exports = Telemetry;
