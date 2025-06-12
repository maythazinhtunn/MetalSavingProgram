const tradeRepository = require('../repositories/tradeRepository');
const walletService = require('../../Wallet/services/walletService');
const livePriceService = require('../../LivePrice/services/livepriceIntegral');
const { Op } = require('sequelize');
const tradeConfigService = require('../../TradeConfiguration/services/tradeConfigurationService');
const { sequelize } = require('../../../models');
const walletService = require("../../Wallet/services/walletService");

require('dotenv').config(); // Load .env variables
const fs = require('fs');
const path = require('path');
// Read units from .env and split into arrays
const currencyUnits = process.env.CURRENCY_UNITS?.split(',') || [];
const metalUnits = process.env.METAL_UNITS?.split(',') || [];

class TradeService {    

    buyByCurrency = async (tradeData) => {
        const { metal, amount, gsc_id, source_wallet_id } = tradeData;
        
        const sourceWallet = await walletService.getWalletById(source_wallet_id);
        const source_wallet_unit = sourceWallet.unit;
        
        if (!metal || !source_wallet_id || !amount || !gsc_id) {
            throw new Error('Missing required fields');
        }
        
        if (!metalUnits.includes(metal)) {
            throw new Error('Invalid metal type input');
        }
        
        if (!currencyUnits.includes(source_wallet_unit)) {
            throw new Error('Source Wallet must be currency wallet!');
        }
        
        const filters = {
            category: 'premium_price',
            action: 'buy',
            currency: 'USD',
            metal: metal
        };
        
        const premiumConfigs = await tradeConfigService.getFilteredConfigurations(filters);
        
        if (!premiumConfigs || premiumConfigs.length === 0) {
            throw new Error('No premium price configuration found for this metal and currency');
        }
        
        const premium_price = parseFloat(premiumConfigs[0].value); // assuming `.value` exists
        
        const filePath = path.join(__dirname, '../../LivePrice/services/live_price_integral.json');
        
        let livePriceData = {};
        try {
            livePriceData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch (err) {
            throw new Error(`Error reading live price data: ${err.message}`);
        }       

        const usd_pair = null
        const usd_to_currency  = null
        // Construct pair name and read ask price from JSON
        if (source_wallet_unit !== "USD")
            {   
                usd_pair = `USD/${source_wallet_unit}`;
                if (!livePriceData[usd_pair] || !livePriceData[usd_pair].ask_price) {
                    throw new Error(`Live price for ${usd_pair} not available`);
                }
                usd_to_currency = livePriceData[usd_pair].ask_price;
            }

        const metal_pair = `${metal}/USD`;
        
        if (!livePriceData[metal_pair] || !livePriceData[metal_pair].ask_price) {
            throw new Error(`Live price for ${metal_pair} not available`);
        }        
        
        const metal_to_usd = livePriceData[metal_pair].ask_price;

        
        let liveprice = metal_to_usd 
        
        if (source_wallet_unit !== "USD")
            {   
                liveprice = metal_to_usd * usd_to_currency; // final price in currency

            }
        const getmetalweight = amount / (liveprice + premium_price)
      
        return {
            message: 'Estimated Weight',
            metal: metal,
            amount: amount,
            gsc_id: gsc_id,
            source_wallet_id: source_wallet_id,
            source_wallet_unit: source_wallet_unit,
            premium_price: premium_price,
            liveprice: liveprice,
            getmetalweight: getmetalweight
        };
    };

    buyTrade = async (tradeData) => {
        const { metal, amount, gsc_id, source_wallet_id } = tradeData;
        
        const sourceWallet = await walletService.getWalletById(source_wallet_id);
        const source_wallet_unit = sourceWallet.unit;
        
        if (!metal || !source_wallet_id || !amount || !gsc_id) {
            throw new Error('Missing required fields');
        }
        
        if (!metalUnits.includes(metal)) {
            throw new Error('Invalid metal type input');
        }
        
        if (!currencyUnits.includes(source_wallet_unit)) {
            throw new Error('Source Wallet must be currency wallet!');
        }
        
        const filters = {
            category: 'premium_price',
            action: 'buy',
            currency: 'USD',
            metal: metal
        };
        
        const premiumConfigs = await tradeConfigService.getFilteredConfigurations(filters);
        
        if (!premiumConfigs || premiumConfigs.length === 0) {
            throw new Error('No premium price configuration found for this metal and currency');
        }
        
        const premium_price = parseFloat(premiumConfigs[0].value); // assuming `.value` exists
        
        const filePath = path.join(__dirname, '../../LivePrice/services/live_price_integral.json');
        
        let livePriceData = {};
        try {
            livePriceData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch (err) {
            throw new Error(`Error reading live price data: ${err.message}`);
        }       

        const usd_pair = null
        const usd_to_currency  = null
        // Construct pair name and read ask price from JSON
        if (source_wallet_unit !== "USD")
            {   
                usd_pair = `USD/${source_wallet_unit}`;
                if (!livePriceData[usd_pair] || !livePriceData[usd_pair].ask_price) {
                    throw new Error(`Live price for ${usd_pair} not available`);
                }
                usd_to_currency = livePriceData[usd_pair].ask_price;
            }

        const metal_pair = `${metal}/USD`;
        
        if (!livePriceData[metal_pair] || !livePriceData[metal_pair].ask_price) {
            throw new Error(`Live price for ${metal_pair} not available`);
        }        
        
        const metal_to_usd = livePriceData[metal_pair].ask_price;
        
        let liveprice = metal_to_usd 
        
        if (source_wallet_unit !== "USD")
            {   
                liveprice = metal_to_usd * usd_to_currency; // final price in currency

            }
        const getmetal = amount / (liveprice + premium_price)

        const newTrade = await tradeRepository.buyTrade({
            metal,
            unit: source_wallet_unit,
            amount,
            gsc_id,
            premium_price,
            trade_type: 'withdraw',
            trade_date: new Date(),
            liveprice
        });
        
        return {
            message: 'Buy trade created successfully',
            trade: newTrade,
            premium_price,
            liveprice
        };
    };

    createTrade = async (gsc_id, tradeData, transaction) => {
        const { from_unit, to_unit, from_amount, trade_type } = tradeData;

        // Validate required fields
        if (!from_unit || !to_unit || !from_amount || !trade_type) {
            throw new Error('All trade fields are required');
        }

        if (from_unit === to_unit) {
            throw new Error('Cannot trade between the same currency units');
        }

        if (from_amount <= 0) {
            throw new Error('Amount must be greater than 0');
        }

        // Get current live prices
        const fromPrice = await livePriceService.getCurrentPrice(from_unit);
        const toPrice = await livePriceService.getCurrentPrice(to_unit);

        if (!fromPrice || !toPrice) {
            throw new Error('Unable to fetch current prices for the requested currencies');
        }

        // Calculate conversion
        const exchangeRate = fromPrice.price / toPrice.price;
        const to_amount = from_amount * exchangeRate;

        // Calculate fees (0.5% trading fee)
        const trading_fee_percentage = 0.005;
        const trading_fee = from_amount * trading_fee_percentage;
        const net_amount = from_amount - trading_fee;

        // Verify user has sufficient balance in from wallet
        const fromWallet = await walletService.getWalletByUserAndUnit(gsc_id, from_unit);
        if (!fromWallet) {
            throw new Error(`${from_unit} wallet not found`);
        }

        if (fromWallet.balance < from_amount) {
            throw new Error(`Insufficient balance in ${from_unit} wallet`);
        }

        // Create trade record
        const tradeRecord = {
            gsc_id,
            from_unit,
            to_unit,
            from_amount,
            to_amount: net_amount * exchangeRate, // Apply fee to final amount
            exchange_rate: exchangeRate,
            trading_fee,
            trade_type, // 'buy', 'sell', 'exchange'
            status: 'pending',
            created_at: new Date(),
            updated_at: new Date()
        };

        const createdTrade = await tradeRepository.createTrade(tradeRecord, transaction);

        // Update wallet balances
        await walletService.updateWalletBalance(gsc_id, from_unit, -from_amount, transaction);
        
        // For now, just create the trade record. Actual balance updates might be done after approval
        return {
            message: 'Trade created successfully',
            trade: createdTrade,
            trading_fee,
            exchange_rate: exchangeRate
        };
    };

    getTradeHistory = async (gsc_id, filters = {}) => {
        const { page = 1, limit = 10, status, type } = filters;
        const offset = (page - 1) * limit;

        const whereClause = { gsc_id };
        if (status) whereClause.status = status;
        if (type) whereClause.trade_type = type;

        const trades = await tradeRepository.getTradeHistory(whereClause, {
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['created_at', 'DESC']]
        });

        const totalCount = await tradeRepository.countTrades(whereClause);

        return {
            trades: trades.rows,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: totalCount,
                totalPages: Math.ceil(totalCount / limit)
            }
        };
    };

    getTradeById = async (tradeId, gsc_id) => {
        const trade = await tradeRepository.getTradeById(tradeId);
        
        if (!trade) {
            throw new Error('Trade not found');
        }

        // Ensure user can only access their own trades (unless admin)
        if (trade.gsc_id !== gsc_id) {
            throw new Error('Unauthorized access to trade');
        }

        return trade;
    };

    updateTradeStatus = async (tradeId, status, adminId, admin_notes, transaction) => {
        const validStatuses = ['pending', 'approved', 'completed', 'rejected', 'cancelled'];
        
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid trade status');
        }

        const trade = await tradeRepository.getTradeById(tradeId);
        if (!trade) {
            throw new Error('Trade not found');
        }

        if (trade.status === 'completed' || trade.status === 'cancelled') {
            throw new Error('Cannot modify completed or cancelled trades');
        }

        const updateData = {
            status,
            admin_notes,
            updated_at: new Date(),
            approved_by: adminId
        };

        // If approving the trade, update wallet balances
        if (status === 'approved' && trade.status === 'pending') {
            await walletService.updateWalletBalance(trade.gsc_id, trade.to_unit, trade.to_amount, transaction);
        }

        // If rejecting the trade, refund the from_amount
        if (status === 'rejected' && trade.status === 'pending') {
            await walletService.updateWalletBalance(trade.gsc_id, trade.from_unit, trade.from_amount, transaction);
        }

        const updatedTrade = await tradeRepository.updateTrade(tradeId, updateData, transaction);
        
        return {
            message: `Trade ${status} successfully`,
            trade: updatedTrade
        };
    };

    cancelTrade = async (tradeId, gsc_id, transaction) => {
        const trade = await tradeRepository.getTradeById(tradeId);
        
        if (!trade) {
            throw new Error('Trade not found');
        }

        if (trade.gsc_id !== gsc_id) {
            throw new Error('Unauthorized to cancel this trade');
        }

        if (trade.status !== 'pending') {
            throw new Error('Only pending trades can be cancelled');
        }

        // Refund the from_amount to user's wallet
        await walletService.updateWalletBalance(gsc_id, trade.from_unit, trade.from_amount, transaction);

        const updatedTrade = await tradeRepository.updateTrade(tradeId, {
            status: 'cancelled',
            updated_at: new Date()
        }, transaction);

        return {
            message: 'Trade cancelled successfully',
            trade: updatedTrade
        };
    };

    getAllTrades = async (filters = {}) => {
        const { page = 1, limit = 10, status, type, userId } = filters;
        const offset = (page - 1) * limit;

        const whereClause = {};
        if (status) whereClause.status = status;
        if (type) whereClause.trade_type = type;
        if (userId) whereClause.gsc_id = userId;

        const trades = await tradeRepository.getTradeHistory(whereClause, {
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['created_at', 'DESC']]
        });

        const totalCount = await tradeRepository.countTrades(whereClause);

        return {
            trades: trades.rows,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: totalCount,
                totalPages: Math.ceil(totalCount / limit)
            }
        };
    };

    getTradeStatistics = async (gsc_id, period = '30d') => {
        const endDate = new Date();
        let startDate = new Date();

        // Calculate start date based on period
        switch (period) {
            case '7d':
                startDate.setDate(endDate.getDate() - 7);
                break;
            case '30d':
                startDate.setDate(endDate.getDate() - 30);
                break;
            case '90d':
                startDate.setDate(endDate.getDate() - 90);
                break;
            case '1y':
                startDate.setFullYear(endDate.getFullYear() - 1);
                break;
            default:
                startDate.setDate(endDate.getDate() - 30);
        }

        const whereClause = {
            gsc_id,
            created_at: {
                [Op.between]: [startDate, endDate]
            }
        };

        const stats = await tradeRepository.getTradeStatistics(whereClause);

        return {
            period,
            total_trades: stats.totalTrades,
            total_volume: stats.totalVolume,
            total_fees: stats.totalFees,
            successful_trades: stats.successfulTrades,
            pending_trades: stats.pendingTrades,
            cancelled_trades: stats.cancelledTrades,
            success_rate: stats.totalTrades > 0 ? (stats.successfulTrades / stats.totalTrades * 100).toFixed(2) : 0
        };
    };



}

module.exports = new TradeService(); 