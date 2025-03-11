const Joi = require("joi");

const transactionSchema = Joi.object({
  trade_id: Joi.string().max(20).required(),
  timestamp: Joi.date().required(),
  user_id: Joi.string().max(20).required(),
  wallet_id: Joi.string().max(20).required(),
  dr_cr: Joi.string().valid("DEBIT", "CREDIT").required(),
  amount: Joi.number().precision(5).required(),
  ref: Joi.string().max(255).allow(null, ""),
});

module.exports = transactionSchema;
