const Joi = require('joi');

const walletSchema = Joi.object({
  Wallet_ID: Joi.string().max(20).required(),
  GSC_ID: Joi.string().max(20).optional(),
  Wallet_Name: Joi.string().max(100).required(),
  USD: Joi.number().precision(5).optional(),
  SGD: Joi.number().precision(5).optional(),
  MYR: Joi.number().precision(5).optional(),
  XAU: Joi.number().precision(5).optional(),
  XPT: Joi.number().precision(5).optional(),
  Open_Date: Joi.date().optional(),
  Last_Updated: Joi.date().optional(),
  Update_Admin_ID: Joi.string().max(20).optional(),
  Wallet_Status: Joi.string().max(20).optional(),
  KYC_Status: Joi.string().max(20).optional(),
});

const validateWallet = (data) => {
  return walletSchema.validate(data, { abortEarly: false });
};

module.exports = { validateWallet };