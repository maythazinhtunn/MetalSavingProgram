const autoSaveRoutes = require('../modules/AutoSave/routes/autoSaveRoutes');
const walletRoutes = require('../modules/Wallet/routes/walletRouters');
const transactionRoutes = require('../modules/Transactions/routes/transactionRoutes');

module.exports = function (app) {
    app.use('/api/autosave', autoSaveRoutes);
    app.use('/api/wallets', walletRoutes);
    app.use('/api/transactions', transactionRoutes);
}
