const express = require('express');
const router = express.Router();
const autoSaveController = require('../controllers/autoSaveController');

// router.post('/', autoSaveController.createAutoSave);
router.post('/create', autoSaveController.createAutoSave);
router.get('/', autoSaveController.getAllAutoSaves);
router.get('/read', autoSaveController.readAllAutoSaves);
router.get('/buymetal', autoSaveController.buyAutoSaveMetal)

module.exports = router;