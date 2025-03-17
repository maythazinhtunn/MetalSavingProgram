const Joi = require('joi');

const walletSchema = Joi.object({
  gsc_id: Joi.string().max(20).optional(),
  wallet_name: Joi.string().max(100).required(),
  unit: Joi.string().max(50).required(),
  balance: Joi.number().precision(5).optional(),
  created_at: Joi.date().optional(),
  updated_at: Joi.date().optional(),
  update_admin_id: Joi.string().max(20).optional(),
  wallet_status: Joi.string().max(20).optional(),
  kyc_status: Joi.string().max(20).optional(),
});

const validateWallet = (data) => {
  return walletSchema.validate(data, { abortEarly: false });
};

const transferWalletSchmea = Joi.object({
  source_wallet_id: Joi.string().required(),
  destination_wallet_id: Joi.string().required(),
  // unit: Joi.string().valid('USD', 'SGD', 'MYR', 'XAU', 'XAG', 'XPT').required(),
  amount: Joi.number().required(),
  gsc_id: Joi.string().max(20).optional()
})

const validateTransferWallet = (data) => {
  return transferWalletSchmea.validate(data, { abortEarly: false });
}

module.exports = { validateWallet, validateTransferWallet };