const walletService = require("../../../Wallet/services/walletService");
const transactionService = require("../../../Transactions/services/transactionService");
const { getAllAvailablePlanAutoSaves, getAllAvailableGoalAutoSaves } = require("../../repositories/autoSaveRepository");
const livePrice = require("../../../LivePrice/liveprice");

class SaveMetalStrategy {
    constructor() {
        this.price = null; // Initialize price as null
    }

    async execute(data) {
        try {
            // Check if today is a weekend or holiday
            // if (this.isWeekendOrHoliday()) {
            //     console.log("Cannot save metal plan, it's a weekend or holiday.");
            //     return;
            // }

            // Fetch prices once and cache them
            this.price = await this.get10AmPrices();

            // Get available plans and goals
            const availablePlans = await this.getAvailablePlaneBaseAutoSave();
            // const availableGoals = this.getAvailableGoalBaseAutoSave();

            // if (availablePlans.length === 0 && availableGoals.length === 0) {
            if (availablePlans.length === 0) {
                console.log("No available metal plans or goals.");
                return;
            }

            let v = 0;
            for (let plan of availablePlans) {
                await this.saveMetalPlan(plan);
            }

            // Process available goals
            // for (const goal of availableGoals) {
            //     await this.saveMetalGoal(goal);
            // }

            // Update primary wallet and transactions

            //update primary
            await this.updatePrimary();
        } catch (error) {
            console.error("Error executing SaveMetalStrategy:", error);
        }
    }

    async updatePrimary() {
        try {
            const primaryWallet = await walletService.getPrimaryWallet();
            const tradeId = await transactionService.getTradeID();
            const transactions = await transactionService.getTransactionByTradeId(tradeId);
            const amounts = transactionService.calculate_total_amount(transactions);

            for (const [unit, amount] of Object.entries(amounts)) {

                if(unit === 'XAU' || unit === 'XAG' || unit === 'XPT'){
                    await transactionService.createTransactionForAutoSave(
                        primaryWallet.Wallet_ID,
                        1,
                        unit,
                        amount,
                        'SGD',
                        'CR'
                    );
                }else{
                    await transactionService.createTransactionForAutoSave(
                        primaryWallet.Wallet_ID,
                        1,
                        unit,
                        amount,
                        'SGD',
                        'DR'
                    );
                }
            }

            await transactionService.updateTradeID();
        } catch (error) {
            console.error("Error updating primary wallet:", error);
        }
    }

    async saveMetalPlan(autoSave) {
        try {
            const { Source_Amount, Frequency, Source_Unit, Target_Unit, Destination_Wallet_ID, Plan_ID } = autoSave;

            // Calculate daily save amount
            let dailySaveAmount = Source_Amount / Frequency;
            if (Source_Unit === 'USD') {
                dailySaveAmount *= this.price.SGD;
            }

            // Convert to target unit (XAU, XAG, XPT)
            const dailySaveAmountOz = this.convertToTargetUnit(dailySaveAmount, Target_Unit);

            // Perform wallet transfer
            const primaryWallet = await walletService.getPrimaryWallet();
            const userWallet = await walletService.getWalletById(Destination_Wallet_ID);
            await walletService.walletToWalletTransfer(
                primaryWallet.Wallet_ID,
                Destination_Wallet_ID,
                dailySaveAmountOz,
                Target_Unit
            );

            await walletService.walletToWalletTransfer(
                Destination_Wallet_ID,
                primaryWallet.Wallet_ID,
                dailySaveAmount,
                Source_Unit
            )

            // Create transaction for metal 
            await transactionService.createTransactionForAutoSave(
                Destination_Wallet_ID,
                userWallet == null ? '0' : userWallet.GSC_ID,
                Target_Unit,
                dailySaveAmountOz,
                Source_Unit,
                'DR'
            );

            // Create transaction for currency
            await transactionService.createTransactionForAutoSave(
                Destination_Wallet_ID,
                userWallet == null? '0' : userWallet.GSC_ID,
                Source_Unit,
                dailySaveAmount,
                Source_Unit,
                'CR'
            )

        } catch (error) {
            console.error("Error saving metal plan:", error);
        }
    }

    async saveMetalGoal(autoSave) {
        try {
            const { frequency, source_unit, target_unit, Destination_Wallet_IDs, plan_id, target_amount } = autoSave;

            // Calculate daily save amount in ounces
            const dailySaveAmountOz = target_amount / frequency;

            // Convert to SGD and USD (if needed)
            const dailySaveAmountSgd = dailySaveAmountOz * this.price["XAUSGD.GSW"];
            const dailySaveAmountUsd = dailySaveAmountSgd / this.price.SGD;


        } catch (error) {
            console.error("Error saving metal goal:", error);
        }
    }

    convertToTargetUnit(amount, targetUnit) {
        const conversionRates = {
            'XAU': this.price["XAUSGD.GSW"],
            'XAG': this.price["XAGSGD.GSW"],
            'XPT': this.price["XPTSGD.GSW"]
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

    async get10AmPrices() {
        return await livePrice.readDataFromFile();
        // this.price = {
        //     "XAUSGD.GSW": 3572.051,
        //     "XAGSGD.GSW": 41.74945,
        //     "XPTSGD.GSW": 1294.112,
        //     "XAUUSD.GSW": 2876.98,
        //     "XAGUSD.GSW": 32.874,
        //     "XPTUSD.GSW": 1004.2814,
        //     "SGD": 1.35,
        // };

    }
}

let save = new SaveMetalStrategy();
save.execute({});

module.exports = SaveMetalStrategy;