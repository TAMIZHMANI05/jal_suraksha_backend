const express = require('express');
const { getLogById,getDeviceLogs,logData } = require("./device_log.controller");

const router = express.Router();


router.get('/:id', getLogById);
router.get('/device/:id', getDeviceLogs);
router.post('/device/:id', logData);

module.exports = router;