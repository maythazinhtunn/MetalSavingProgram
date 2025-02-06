const Joi = require("joi");

const transactionSchema = Joi.object({
  Trade_ID: Joi.string().max(20).required(),
  Timestamp: Joi.date().required(),
  User_ID: Joi.string().max(20).required(),
  Wallet_ID: Joi.string().max(20).required(),
  DR_CR: Joi.string().valid("DEBIT", "CREDIT").required(),
  Unit: Joi.string().max(10).required(),
  Amount: Joi.number().precision(5).required(),
  Ref: Joi.string().max(255).allow(null, ""),
});

module.exports = transactionSchema;
