const express = require('express');
const router = express.Router();
const autoSaveController = require('../controllers/autoSaveController');
const authMiddleware = require('../../../middleware/authMiddleware')


router.use(authMiddleware)
router.post('/createAutoSaveGoalMode', autoSaveController.createAutoSaveGoalMode);
router.post('/createAutoSavePlanMode', autoSaveController.createAutoSavePlanMode);
router.post('/saveMetal', autoSaveController.buyAutoSaveMetal)
router.get('/getAllAutoSaveGoalMode', autoSaveController.getAllAutoSaveGoalMode);
router.get('/getAllAutoSavePlanMode', autoSaveController.getAllAutoSavePlanMode);
router.get('/getAllAutoSaveGoalModeById/:id', autoSaveController.getAutoSaveGoalModeById);
router.get('/getAllAutoSavePlanModeById/:id', autoSaveController.getAutoSavePlanModeById);
router.get('/read', autoSaveController.readAllAutoSaves);
router.get('/buymetal', autoSaveController.buyAutoSaveMetal)
router.get('/getAllAutoSaveGoalModeByWalletId/:walletid', autoSaveController.getAllAutoSaveGoalModeByWalletId);
router.get('/getAllAutoSavePlanModeByWalletId/:walletid', autoSaveController.getAllAutoSavePlanModeByWalletId);


module.exports = router;