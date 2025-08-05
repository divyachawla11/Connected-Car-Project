const express = require('express');
const router = express.Router();
const {
    createVehicle,
    listVehicles,
    getVehicle,
    deleteVehicle
} = require('../controllers/vehicleController');

router.post('/', createVehicle);
router.get('/', listVehicles);
router.get('/:vin', getVehicle);
router.delete('/:vin', deleteVehicle);

module.exports = router;

