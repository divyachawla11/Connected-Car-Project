const app = require('./app');

const PORT = process.env.PORT || 3000;
const { loadDummyVehicles, loadDummyTelemetry, loadDummyAlerts } = require('./data/dummy');

loadDummyVehicles();
loadDummyTelemetry();
// loadDummyAlerts();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


