// const { Trade } = require('../../../models'); // Assuming Trade model exists
const { sequelize } = require('../../../models');

class TradeRepository {

    createTrade = async (tradeData, transaction) => {
        return await Trade.create(tradeData, { transaction });
    };

    buyTrade = async (trade) => {
        try {
            const newTrade = await Trade.create(trade);
            return newTrade;
        } catch (err) {
            throw new Error('Failed to create trade: ' + err.message);
        }
    }

    getTradeById = async (tradeId) => {
        return await Trade.findByPk(tradeId);
    };

    getTradeHistory = async (whereClause, options = {}) => {
        return await Trade.findAndCountAll({
            where: whereClause,
            ...options
        });
    };

    updateTrade = async (tradeId, updateData, transaction) => {
        const [updatedRows] = await Trade.update(updateData, {
            where: { id: tradeId },
            transaction
        });

        if (updatedRows === 0) {
            throw new Error('Trade not found or could not be updated');
        }

        return await Trade.findByPk(tradeId, { transaction });
    };

    countTrades = async (whereClause) => {
        return await Trade.count({ where: whereClause });
    };

    getTradeStatistics = async (whereClause) => {
        const stats = await Trade.findAll({
            where: whereClause,
            attributes: [
                [sequelize.fn('COUNT', sequelize.col('id')), 'totalTrades'],
                [sequelize.fn('SUM', sequelize.col('from_amount')), 'totalVolume'],
                [sequelize.fn('SUM', sequelize.col('trading_fee')), 'totalFees'],
                [sequelize.fn('COUNT', sequelize.literal("CASE WHEN status = 'completed' THEN 1 END")), 'successfulTrades'],
                [sequelize.fn('COUNT', sequelize.literal("CASE WHEN status = 'pending' THEN 1 END")), 'pendingTrades'],
                [sequelize.fn('COUNT', sequelize.literal("CASE WHEN status = 'cancelled' THEN 1 END")), 'cancelledTrades']
            ],
            raw: true
        });

        const result = stats[0] || {};
        
        return {
            totalTrades: parseInt(result.totalTrades) || 0,
            totalVolume: parseFloat(result.totalVolume) || 0,
            totalFees: parseFloat(result.totalFees) || 0,
            successfulTrades: parseInt(result.successfulTrades) || 0,
            pendingTrades: parseInt(result.pendingTrades) || 0,
            cancelledTrades: parseInt(result.cancelledTrades) || 0
        };
    };

    getTradesByStatus = async (status, options = {}) => {
        return await Trade.findAndCountAll({
            where: { status },
            ...options
        });
    };

    getTradesByUser = async (gsc_id, options = {}) => {
        return await Trade.findAndCountAll({
            where: { gsc_id },
            ...options
        });
    };

    deleteTrade = async (tradeId, transaction) => {
        const deletedRows = await Trade.destroy({
            where: { id: tradeId },
            transaction
        });

        if (deletedRows === 0) {
            throw new Error('Trade not found or could not be deleted');
        }

        return { message: 'Trade deleted successfully' };
    };
}

module.exports = new TradeRepository(); 