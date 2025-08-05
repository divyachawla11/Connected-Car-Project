class Vehicle {
    constructor(vin, manufacturer, model, fleetId, owner, status = 'Active') {
        this.vin = vin;
        this.manufacturer = manufacturer;
        this.model = model;
        this.fleetId = fleetId;
        this.owner = owner;
        this.status = status;
    }
}

module.exports = Vehicle;
