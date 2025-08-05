const express = require('express');
const router = express.Router();
const {
    receiveTelemetry,
    getLatestTelemetry
} = require('../controllers/telemetryController');

router.post('/', receiveTelemetry);
router.get('/:vin/latest', getLatestTelemetry);

module.exports = router;

