const express = require('express');
const router = express.Router();
const { fleetSummary } = require('../controllers/analyticsController');

router.get('/fleet-summary', fleetSummary);

module.exports = router;
