const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");
const authMiddleware = require('../../../middleware/authMiddleware')

router.use(authMiddleware)
router.post("/", transactionController.create);
router.get("/", transactionController.getAll);
// router.get("/walletAnduser/:walletId/:userId", transactionController.getTransactionByWalletandUser)
router.get("/getTransactionByUser/:user_id", transactionController.getTransactionByUserId);
router.get("/filter", transactionController.getFilteredTransactions);
router.get("/:id", transactionController.getById);
router.put("/:id", transactionController.update);
router.delete("/:id", transactionController.delete);

module.exports = router;
