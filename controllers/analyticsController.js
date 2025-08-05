const { getFleetSummary } = require('../utils/analytics');

exports.fleetSummary = (req, res) => {
    const summary = getFleetSummary();
    res.json(summary);
};
