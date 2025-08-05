const express = require('express');
const app = express();
const vehicleRoutes = require('./routes/vehicles');
const telemetryRoutes = require('./routes/telemetry');
const alertRoutes = require('./routes/alert');
const analyticsRoutes = require('./routes/analytics');

app.use(express.json());

app.use('/api/vehicles', vehicleRoutes);
app.use('/api/telemetry', telemetryRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
    res.send('Connected Car Fleet Management System');
});

module.exports = app;


