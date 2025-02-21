const express = require('express');
const router = express.Router();
const autoSaveController = require('../controllers/autoSaveController');

// router.post('/', autoSaveController.createAutoSave);
router.post('/createAutoSaveGoalMode', autoSaveController.createAutoSaveGoalMode);
router.post('/createAutoSavePlanMode', autoSaveController.createAutoSavePlanMode);
router.get('/getAllAutoSaveGoalMode', autoSaveController.getAllAutoSaveGoalMode);
router.get('/getAllAutoSavePlanMode', autoSaveController.getAllAutoSavePlanMode);
router.get('/getAllAutoSaveGoalModeById/:id', autoSaveController.getAutoSaveGoalModeById);
router.get('/getAllAutoSavePlanModeById/:id', autoSaveController.getAutoSavePlanModeById);
router.get('/read', autoSaveController.readAllAutoSaves);
router.get('/buymetal', autoSaveController.buyAutoSaveMetal)
// router.get('/etl', autoSaveController.getAllAutoS)

module.exports = router;