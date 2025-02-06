const express = require('express');
const router = express.Router();
const autoSaveController = require('../controllers/autoSaveController');

router.get('/', autoSaveController.createAutoSave);
// router.get('/', autoSaveController.getAllAutoSaves);
router.get('/read', autoSaveController.readAllAutoSaves);




module.exports = router;