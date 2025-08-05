const vehicles = require('../data/vehicles');
const telemetryData = require('../data/telemetryData');

exports.getFleetSummary = () => {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    let activeCount = 0, inactiveCount = 0;
    let totalFuel = 0, fuelCount = 0;
    let totalDistance = 0;

    vehicles.forEach((vehicle, vin) => {
        const data = telemetryData.get(vin);
        if (!data || data.length === 0) {
            inactiveCount++;
            return;
        }

        const latest = data[data.length - 1];
        const lastUpdate = new Date(latest.timestamp);

        if (lastUpdate >= oneDayAgo) activeCount++;
        else inactiveCount++;

        if (typeof latest.fuelLevel === 'number') {
            totalFuel += latest.fuelLevel;
            fuelCount++;
        }

        // Filter last 24h odometer diff
        const readings = data.filter(d => new Date(d.timestamp) >= oneDayAgo);
        if (readings.length >= 2) {
            const distance = readings[readings.length - 1].odometer - readings[0].odometer;
            if (distance > 0) totalDistance += distance;
        }
    });

    const averageFuel = fuelCount ? (totalFuel / fuelCount).toFixed(2) : 'N/A';

    return {
        activeVehicles: activeCount,
        inactiveVehicles: inactiveCount,
        averageFuelLevel: averageFuel,
        totalDistanceLast24h: totalDistance
    };
};
