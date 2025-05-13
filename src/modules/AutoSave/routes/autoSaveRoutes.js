const express = require('express');
const router = express.Router();
const autoSaveController = require('../controllers/autoSaveController');
const authMiddleware = require('../../../middleware/authMiddleware')
const authorizeAdmin = require('../../../middleware/authorizeAdmin')

router.use(authMiddleware)
router.post('/createAutoSaveGoalMode', autoSaveController.createAutoSaveGoalMode);
router.post('/createAutoSavePlanMode', autoSaveController.createAutoSavePlanMode);
router.post('/saveMetal', authorizeAdmin, autoSaveController.buyAutoSaveMetal)
router.post('/revertAutoSave', authorizeAdmin, autoSaveController.revertAutoSave);
router.get('/getAllAutoSaveGoalMode', autoSaveController.getAllAutoSaveGoalMode);
router.get('/getAllAutoSavePlanMode', autoSaveController.getAllAutoSavePlanMode);
router.get('/getAllAutoSaveGoalModeById/:id', autoSaveController.getAutoSaveGoalModeById);
router.get('/getAllAutoSavePlanModeById/:id', autoSaveController.getAutoSavePlanModeById);
router.get('/getAll',authorizeAdmin,  autoSaveController.readAllAutoSaves);
router.get('/getAllAutoSaveGoalModeByWalletId/:walletid', autoSaveController.getAllAutoSaveGoalModeByWalletId);
router.get('/getAllAutoSavePlanModeByWalletId/:walletid', autoSaveController.getAllAutoSavePlanModeByWalletId);
router.get('/getAllAutoSaveGoalModeByUserId/:userid', autoSaveController.getAllAutoSaveGoalModeByUserID);
router.get('/getAllAutoSavePlanModeByUserId/:userid', autoSaveController.getAllAutoSavePlanModeByUserID);
router.get('/getAllAutoSave/:userid', autoSaveController.getAllAutoSave);

module.exports = router;