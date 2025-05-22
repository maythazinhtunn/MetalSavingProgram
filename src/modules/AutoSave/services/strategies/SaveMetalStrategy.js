const walletService = require("../../../Wallet/services/walletService");
const transactionService = require("../../../Transactions/services/transactionService");
const tradeIdService = require("../../../Transactions/services/tradeIdService")
const ExchangeRateService = require("../../../ExchangeRate/services/ExchangeRateService")
const { getAllAvailablePlanAutoSaves, getAllAvailableGoalAutoSaves, updateTotalCollectFreq } = require("../../repositories/autoSaveRepository");
const livePrice = require("../../../LivePrice/liveprice");
const { or, and } = require("sequelize");

class SaveMetalStrategy {
    constructor() {
        this.price = null; // Initialize price as null
    }

    async execute(data) {
        try {
            // Check if today is a weekend or holiday
            let weekend_check = this.isWeekendOrHoliday();
            if (weekend_check.isHoliday || weekend_check.isWeekend) {
                console.log("Cannot save metal plan, it's a weekend or holiday.");
                return;
            }

            // Fetch prices once and cache them
            // this.price = await this.get10AmPrices();
            // this.price = await livePrice.readDataFromFile()
            // this.price = await askPriceService.transformPriceData()
            this.price = await ExchangeRateService.transformExchangeRates()
            console.log("This price:", JSON.stringify(this.price, null, 2));

            // Get available plans and goals
            const availablePlans = await this.getAvailablePlaneBaseAutoSave();
            const availableGoals = await this.getAvailableGoalBaseAutoSave();

            if (availablePlans.length === 0 && availableGoals.length === 0) {
                console.log("No available metal plans or goals.");
                return;
            }

            for (let plan of availablePlans) {
                if (plan.remaining_frequency !== 0 && plan.status === "active") {
                    await this.saveMetalPlan(plan);
                }
            }

            for (const goal of availableGoals) {
                if (goal.remaining_frequency !== 0 && goal.status === "active") {
                    await this.saveMetalGoal(goal);
                }
            }

            //update primary
            // await this.updatePrimary();
        } catch (error) {
            console.error("Error executing SaveMetalStrategy:", error);
            
        }
    }

    async updatePrimary() {
        try {
            // const primaryWallet = await walletService.getPrimaryWallet();
            const tradeId = await tradeIdService.getTradeID();
            const transactions = await transactionService.getTransactionByTradeId(tradeId);
            const amounts = await transactionService.calculate_total_amount(transactions);

            console.log(JSON.stringify(amounts, null, 2));
            for (const unit in amounts.CR) {
                const primaryWallet = await walletService.getPrimaryWallet(`${unit}_Wallet`);
                await transactionService.createTransactionForAutoSave(
                    primaryWallet.wallet_id,
                    primaryWallet.gsc_id,
                    "",
                    amounts.CR[unit],
                    unit,
                    'DR',
                    "Autosave"
                );
            }

            for (const unit in amounts.DR) {
                const primaryWallet = await walletService.getPrimaryWallet(`${unit}_Wallet`);
                await transactionService.createTransactionForAutoSave(
                    primaryWallet.wallet_id,
                    primaryWallet.gsc_id,
                    "",
                    amounts.DR[unit],
                    unit,
                    'CR',
                    "Autosave"
                );
            }
            await tradeIdService.updateTradeID("AUT");
        } catch (error) 
        {
            console.error("Error updating primary wallet:", error);
        }
    }

    async saveMetalPlan(autoSave) {
        try {
            const { 
                plan_id, source_wallet_id, source_amount, destination_wallet_id, 
                frequency, remaining_frequency, total_collect, status
            } = autoSave;
    
            // Fetch wallets
            const userSourceWallet = await walletService.getWalletById(source_wallet_id);
            const userDestWallet = await walletService.getWalletById(destination_wallet_id);
    
            if (!userSourceWallet || !userDestWallet) {
                console.error(`Invalid source or destination wallet.`);
            }
    
            const sourceUnit = userSourceWallet.unit;
            const targetUnit = userDestWallet.unit;
    
            const primaryWalletSource = await walletService.getPrimaryWallet(`${sourceUnit}_Wallet`);
            const primaryWalletTarget = await walletService.getPrimaryWallet(`${targetUnit}_Wallet`);
    
            if (!primaryWalletSource || !primaryWalletTarget) {
                console.error(`Primary wallets not found.`);
            }
    
            // Calculate daily save amount
            const dailySaveAmountUSD = this.convertSourceToUSD(sourceUnit, source_amount / frequency);
            const dailySaveAmountOz = this.convertToTargetUnit(dailySaveAmountUSD, targetUnit);
            
            console.log (`Plan: ${plan_id}`)
            console.log("Daily Save Amount (USD):", dailySaveAmountUSD);

            console.log("Daily Save Amount (targetUnit):", dailySaveAmountOz);
    
            // Validate balances
            if (primaryWalletTarget.balance < dailySaveAmountOz || userSourceWallet.balance < source_amount / frequency) {
                console.error("Insufficient balance in source or primary wallet.");
            }

            // Execute transfers
            await this.executeWalletTransfers({
                sourceWallet: userSourceWallet,
                destWallet: userDestWallet,
                primarySource: primaryWalletSource,
                primaryTarget: primaryWalletTarget,
                sourceUnit,
                targetUnit,
                dailySaveAmount: source_amount / frequency,
                dailySaveAmountOz,
                plan_id
            });
    
            // Update plan details
            await this.updatePlanDetails(plan_id, remaining_frequency, total_collect, dailySaveAmountOz, status);
    
        } catch (error) {
            console.error("Error saving metal plan:", error);
        }
    }

    async saveMetalGoal(autoSave) {
        try {
            const { 
                plan_id, source_wallet_id, destination_wallet_id, target_amount, 
                frequency, remaining_frequency, total_collect, status 
            } = autoSave;
    
            // Fetch wallets
            const userSourceWallet = await walletService.getWalletById(source_wallet_id);
            const userDestWallet = await walletService.getWalletById(destination_wallet_id);
    
            if (!userSourceWallet || !userDestWallet) {
                console.error("Invalid gsc user's source or destination wallet.");
            }
    
            const sourceUnit = userSourceWallet.unit;
            const targetUnit = userDestWallet.unit;
    
            // Calculate daily save amount
            const dailySaveAmountOz = target_amount / frequency;
            const dailySaveAmountUSD = this.convertToUSD(targetUnit, dailySaveAmountOz);
            
            console.log (`Plan: ${plan_id}`)
            console.log("Daily Save Amount (USD):", dailySaveAmountUSD);
            const dailySaveAmount = this.convertFromUSD(sourceUnit, dailySaveAmountUSD);
    
            if (dailySaveAmount <= 0 || dailySaveAmountOz <= 0) {
                console.error(`Conversion error: daily save amount is invalid.`);
            }
    
            // Get primary wallets
            const primaryWalletSource = await walletService.getPrimaryWallet(`${sourceUnit}_Wallet`);
            const primaryWalletTarget = await walletService.getPrimaryWallet(`${targetUnit}_Wallet`);
            console.log (`primaryWalletSource: ${primaryWalletSource}`)
            console.log (`primaryWalletTarget: ${primaryWalletTarget}`)
            
            if (!primaryWalletSource || !primaryWalletTarget) {
                console.error("Primary wallets not found.");
            }
    
            console.log(`Daily Save Amount(${sourceUnit}): ${dailySaveAmount} , ${targetUnit}: ${dailySaveAmountOz} `);
    
            // Validate balances
            if (primaryWalletTarget.balance < dailySaveAmountOz || userSourceWallet.balance < dailySaveAmount) {
                console.error(`Insufficient balance. Required: ${dailySaveAmountOz} ${targetUnit}, ${dailySaveAmount} ${sourceUnit}`);
            }
    
            // Execute wallet transfers
            await this.executeWalletTransfers({
                sourceWallet: userSourceWallet,
                destWallet: userDestWallet,
                primarySource: primaryWalletSource,
                primaryTarget: primaryWalletTarget,
                sourceUnit,
                targetUnit,
                dailySaveAmount,
                dailySaveAmountOz,
                plan_id
            });
    
            // Update plan details
            await this.updatePlanDetails(plan_id, remaining_frequency, total_collect, dailySaveAmountOz, status, "goal");
    
        } catch (error) {
            console.error("Error saving metal goal:", error);
        }
    }
    

    convertSourceToUSD(sourceUnit, amount) {
        if (sourceUnit === "USD") {
            return amount;
        }
        const exchangeKey = `USD${sourceUnit}`;
        // Check if the exchange rate exists
        if (!this.price[exchangeKey] || !this.price[exchangeKey].ask_price) {
            console.error(`Error: Exchange rate for ${exchangeKey} not found.`);
            return ; // Return the original amount if conversion fails
            }

        // Perform conversion
        const conversionRate = this.price[exchangeKey].ask_price;
        console.log("Conversion Rate:", conversionRate);

        return amount / conversionRate;
    }

    convertToUSD(unit, amount) {
        if (["XAU", "XAG", "XPT"].includes(unit)) {
            return amount * this.price[`${unit}USD`].ask_price;
        }
        if (unit === "SGD" || unit === "MYR") {
            return amount / this.price[`USD${unit}`].ask_price;
        }
        return amount; // USD remains unchanged
    }
    
    convertFromUSD(unit, amountUSD) {
        if (["XAU", "XAG", "XPT"].includes(unit)) {
            return amountUSD / this.price[`${unit}USD`].ask_price;
        }
        if (unit === "SGD" || unit === "MYR") {
            return amountUSD * this.price[`USD${unit}`].ask_price;
        }
        return amountUSD; // USD remains unchanged
    }
    
    async executeWalletTransfers({ sourceWallet, destWallet, primarySource, primaryTarget, sourceUnit, targetUnit, dailySaveAmount, dailySaveAmountOz, plan_id }) {
        await walletService.walletToWalletTransfer(primaryTarget.wallet_id, destWallet.wallet_id, targetUnit, dailySaveAmountOz);
        await walletService.walletToWalletTransfer(sourceWallet.wallet_id, primarySource.wallet_id, sourceUnit, dailySaveAmount);
    
        // Log transactions
        await transactionService.createTransactionForAutoSave(destWallet.wallet_id, destWallet.gsc_id, targetUnit, dailySaveAmountOz, sourceUnit, 'DR', plan_id);
        await transactionService.createTransactionForAutoSave(sourceWallet.wallet_id, sourceWallet.gsc_id, targetUnit, dailySaveAmount, sourceUnit, 'CR', plan_id);
        await transactionService.createTransactionForAutoSave(primaryTarget.wallet_id, primaryTarget.gsc_id, targetUnit, dailySaveAmountOz, sourceUnit, 'CR', "Autosave");
        await transactionService.createTransactionForAutoSave(primarySource.wallet_id, primarySource.gsc_id, targetUnit, dailySaveAmount, sourceUnit, 'DR', "Autosave");
    
        await tradeIdService.updateTradeID("AUT");
    }

    async updatePlanDetails(plan_id, remaining_frequency, total_collect, dailySaveAmountOz, status) {
        const updatedFrequency = remaining_frequency - 1;
        const updatedTotalCollect = parseFloat(total_collect || 0) + dailySaveAmountOz;
        const updatedStatus = updatedFrequency === 0 ? 'completed' : status;
        
        console.log(
            "Plan id:",plan_id,
            "remaining_frequency:",remaining_frequency,
            "total_collect:",total_collect,
            "dailySaveAmountOz:",dailySaveAmountOz,
            "status:",status,
            "updatedFreq:", updatedFrequency,
            "updatedTotalCollect:", updatedTotalCollect,
            "updatedStatus:", updatedStatus
        )
        await updateTotalCollectFreq(plan_id, updatedFrequency, updatedTotalCollect, updatedStatus);
    }
    
    convertToTargetUnit(amount, targetUnit) {
        const conversionRates = {
            'XAU': this.price["XAUUSD"].ask_price,
            'XAG': this.price["XAGUSD"].ask_price,
            'XPT': this.price["XPTUSD"].ask_price
        };

        if (!conversionRates[targetUnit]) {
            throw new Error(`Unsupported target unit: ${targetUnit}`);
        }

        return Math.round((amount / conversionRates[targetUnit]) * 100000) / 100000;
    }

    async  getAvailablePlaneBaseAutoSave() {
        const autoSavePlan = await getAllAvailablePlanAutoSaves();
        return autoSavePlan;
    }

    async getAvailableGoalBaseAutoSave() {
        const autoSaveGoldPlan = await getAllAvailableGoalAutoSaves();
        return autoSaveGoldPlan;
    }

    isWeekendOrHoliday() {
        const holidayList = ["2025-02-12", "2025-04-17", "2025-12-25"];
        const today = new Date();
        const dayOfWeek = today.getDay();
        const todayDateString = today.toISOString().split('T')[0];

        return {
            isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
            isHoliday: holidayList.includes(todayDateString),
        };
    }
}


module.exports = SaveMetalStrategy;