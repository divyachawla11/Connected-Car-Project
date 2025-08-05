class Alert {
    constructor(type, vin, severity, timestamp, message) {
        this.id = `${vin}-${Date.now()}`;
        this.type = type;
        this.vin = vin;
        this.severity = severity;
        this.timestamp = timestamp;
        this.message = message;
    }
}

module.exports = Alert;
