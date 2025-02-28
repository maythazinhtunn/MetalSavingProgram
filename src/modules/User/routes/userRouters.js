const express = require('express');
const userController = require('../controllers/userControllers');
const authMiddleware = require('../../../middleware/authMiddleware')

const router = express.Router();

router.use(authMiddleware)
router.post('/', userController.createUser);
router.get('/:id', userController.getUserById);
router.get('/', userController.getAllUsers);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
router.post('/login', userController.loginUser);


module.exports = router;
