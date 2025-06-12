const tradeService = require('../services/tradeService');
const { sequelize } = require('../../../models');

class TradeController {

    buyByCurrency = async (req, res) => {
        try {
            const { metal, amount, gsc_id, source_wallet_id } = req.body;
            const tradeData = {
                metal,
                amount,
                gsc_id,
                source_wallet_id
            };

            const result = await tradeService.buyByCurrency(tradeData);

            res.status(201).json({ message: 'Buy successful', data: result });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    buyByWeight = async (req, res) => {
        try {
            const { metal, amount, gsc_id, source_wallet_id } = req.body;
            const tradeData = {
                metal,
                amount,
                gsc_id,
                source_wallet_id
            };
            const result = await tradeService.buyTrade(tradeData);

            res.status(201).json({ message: 'Buy successful', data: result });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }   
    }

    createTrade = async (req, res) => {
        const transaction = await sequelize.transaction();
        try {
            const tradeData = req.body;
            const { gsc_id } = req.user; // Assuming user is authenticated and attached to req
            
            const response = await tradeService.createTrade(gsc_id, tradeData, transaction);
            await transaction.commit();
            res.status(201).json(response);
        } catch (err) {
            await transaction.rollback();
            res.status(400).json({ error: err.message });
        }
    };



    sellTrade = async (req, res) => {
        try {
            const tradeData = req.body;
            const { gsc_id } = req.user;
            
        } catch (err) {
            await transaction.rollback();
            res.status(400).json({ error: err.message });
        }
    };

    getTradeHistory = async (req, res) => {
        try {
            const { gsc_id } = req.user;
            const { page = 1, limit = 10, status, type } = req.query;
            
            const trades = await tradeService.getTradeHistory(gsc_id, { page, limit, status, type });
            res.status(200).json(trades);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };

    getTradeById = async (req, res) => {
        try {
            const { tradeId } = req.params;
            const { gsc_id } = req.user;
            
            const trade = await tradeService.getTradeById(tradeId, gsc_id);
            res.status(200).json(trade);
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    };

    updateTradeStatus = async (req, res) => {
        const transaction = await sequelize.transaction();
        try {
            const { tradeId } = req.params;
            const { status, admin_notes } = req.body;
            const { gsc_id: adminId } = req.user; // Admin performing the update
            
            const updatedTrade = await tradeService.updateTradeStatus(tradeId, status, adminId, admin_notes, transaction);
            await transaction.commit();
            res.status(200).json(updatedTrade);
        } catch (err) {
            await transaction.rollback();
            res.status(400).json({ error: err.message });
        }
    };

    cancelTrade = async (req, res) => {
        const transaction = await sequelize.transaction();
        try {
            const { tradeId } = req.params;
            const { gsc_id } = req.user;
            
            const cancelledTrade = await tradeService.cancelTrade(tradeId, gsc_id, transaction);
            await transaction.commit();
            res.status(200).json(cancelledTrade);
        } catch (err) {
            await transaction.rollback();
            res.status(400).json({ error: err.message });
        }
    };

    getAllTrades = async (req, res) => {
        try {
            const { page = 1, limit = 10, status, type, userId } = req.query;
            
            const trades = await tradeService.getAllTrades({ page, limit, status, type, userId });
            res.status(200).json(trades);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };

    getTradeStatistics = async (req, res) => {
        try {
            const { gsc_id } = req.user;
            const { period = '30d' } = req.query; // 7d, 30d, 90d, 1y
            
            const stats = await tradeService.getTradeStatistics(gsc_id, period);
            res.status(200).json(stats);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };
}

module.exports = new TradeController(); 