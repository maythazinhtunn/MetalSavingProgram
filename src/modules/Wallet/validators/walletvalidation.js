const Joi = require('joi');

const walletSchema = Joi.object({
  Wallet_ID: Joi.string().max(20).required(),
  GSC_ID: Joi.string().max(20).optional(),
  Wallet_Name: Joi.string().max(100).required(),
  USD: Joi.number().precision(5).optional(),
  SGD: Joi.number().precision(5).optional(),
  MYR: Joi.number().precision(5).optional(),
  XAU: Joi.number().precision(5).optional(),
  XAG: Joi.number().precision(5).optional(),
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

const transferWalletSchmea = Joi.object({
  Source_Wallet_ID: Joi.string().required(),
  Destination_Wallet_ID: Joi.string().required(),
  Type: Joi.string().valid('USD', 'SGD', 'MYR', 'XAU', 'XAG', 'XPT').required(),
  Amount: Joi.number().required()
})

const validateTransferWallet = (data) => {
  return transferWalletSchmea.validate(data, { abortEarly: false });
}

module.exports = { validateWallet, validateTransferWallet };