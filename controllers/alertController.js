const alerts = require('../data/alerts');

exports.getAllAlerts = (req, res) => {
    res.json(alerts);
};

exports.getAlertById = (req, res) => {
    const alert = alerts.find(a => a.id === req.params.id);
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json(alert);
};

