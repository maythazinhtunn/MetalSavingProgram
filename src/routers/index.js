const autoSaveRoutes = require('../modules/AutoSave/routes/autoSaveRoutes');
const walletRoutes = require('../modules/Wallet/routes/walletRouters');
const transactionRoutes = require('../modules/Transactions/routes/transactionRoutes');
const userRoutes = require('../modules/AutoSaveUser/routes/userRouters');
const storageFeeRoutes = require('../modules/StorageFee/routes/storageFeeRoutes');
const authRoutes = require('../modules/Auth/routers/authRoute')
const ExchangeRateRoutes = require('../modules/ExchangeRate/routes/liveExchangeRateRoutes');


module.exports = function (app) {
    app.use('/api/auth', authRoutes)
    app.use('/api/autosave', autoSaveRoutes);
    app.use('/api/wallets', walletRoutes);
    app.use('/api/transactions', transactionRoutes);
    app.use('/api/user', userRoutes);
    app.use('/api/storagefee', storageFeeRoutes);
    app.use('/api/live-exchange-rates', ExchangeRateRoutes);

    
}
