const Joi = require('joi');

const walletSchema = Joi.object({
  GSC_ID: Joi.string().max(20).optional(),
  Wallet_Name: Joi.string().max(100).required(),
  Unit: Joi.string().max(50).required(),
  Balance: Joi.number().precision(5).optional(),
  Created_at: Joi.date().optional(),
  Updated_at: Joi.date().optional(),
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
  Unit: Joi.string().valid('USD', 'SGD', 'MYR', 'XAU', 'XAG', 'XPT').required(),
  Balance: Joi.number().required()
})

const validateTransferWallet = (data) => {
  return transferWalletSchmea.validate(data, { abortEarly: false });
}

module.exports = { validateWallet, validateTransferWallet };