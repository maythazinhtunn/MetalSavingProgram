const walletService = require("../../../Wallet/services/walletService");
const transactionService = require("../../../Transactions/services/transactionService");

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
            this.get10AmPrices();

            // Get available plans and goals
            const availablePlans = this.getAvailablePlaneBaseAutoSave();
            const availableGoals = this.getAvailableGoalBaseAutoSave();

            if (availablePlans.length === 0 && availableGoals.length === 0) {
                console.log("No available metal plans or goals.");
                return;
            }

            // Process available plans
            for (const plan of availablePlans) {
                await this.saveMetalPlan(plan);
            }

            // Process available goals
            // for (const goal of availableGoals) {
            //     await this.saveMetalGoal(goal);
            // }

            // Update primary wallet and transactions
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

                await transactionService.createTransactionForAutoSave(
                    primaryWallet.Wallet_ID,
                    1,
                    unit,
                    amount,
                    'SGD',
                    'CR'
                );
            }

            await transactionService.updateTradeID();
        } catch (error) {
            console.error("Error updating primary wallet:", error);
        }
    }

    async saveMetalPlan(autoSave) {
        try {
            const { source_amount, frequency, source_unit, target_unit, destinatdestination_wallet_id, plan_id } = autoSave;

            // Calculate daily save amount
            let dailySaveAmount = source_amount / frequency;
            if (source_unit === 'USD') {
                dailySaveAmount *= this.price.SGD;
            }

            // Convert to target unit (XAU, XAG, XPT)
            const dailySaveAmountOz = this.convertToTargetUnit(dailySaveAmount, target_unit);

            // Perform wallet transfer
            const primaryWallet = await walletService.getPrimaryWallet();
            await walletService.walletToWalletTransfer(
                primaryWallet.Wallet_ID,
                destinatdestination_wallet_id,
                dailySaveAmountOz,
                target_unit
            );

            // Create transaction
            await transactionService.createTransactionForAutoSave(
                destinatdestination_wallet_id,
                plan_id,
                target_unit,
                dailySaveAmountOz,
                source_unit,
                'DR'
            );
        } catch (error) {
            console.error("Error saving metal plan:", error);
        }
    }

    async saveMetalGoal(autoSave) {
        try {
            const { frequency, source_unit, target_unit, destinatdestination_wallet_id, plan_id, target_amount } = autoSave;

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

    getAvailablePlaneBaseAutoSave() {
        return [
            {
                plan_id: "PLN00001",
                plan_name: "to buy car",
                source_wallet_id: "WAL_077xl3ass53z",
                source_unit: "SGD",
                source_amount: "10000",
                destinatdestination_wallet_id: "WAL_077xl3ass53z",
                target_unit: "XAU",
                start_date: new Date(),
                end_date: new Date(),
                frequency: 1,
            },
            {
                plan_id: "PLN00002",
                plan_name: "to buy house",
                source_wallet_id: "WAL_077xl3ass53z",
                source_unit: "SGD",
                source_amount: "100",
                destinatdestination_wallet_id: "WAL_077xl3ass53z",
                target_unit: "XPT",
                start_date: new Date(),
                end_date: new Date(),
                frequency: 1,
            },
        ];
    }

    getAvailableGoalBaseAutoSave() {
        return [
            {
                plan_id: "PLN00001",
                plan_name: "to buy house",
                source_wallet_id: "WAL_100001",
                source_unit: "XPT",
                destinatdestination_wallet_id: "WAL_100001",
                target_unit: "XPT",
                target_amount: "100",
                start_date: new Date(),
                end_date: new Date(),
                frequency: 20,
            },
        ];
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

    get10AmPrices() {
        this.price = {
            "XAUSGD.GSW": 3883.93,
            "XAGSGD.GSW": 44.38,
            "XPTSGD.GSW": 1355.78,
            "XAUUSD.GSW": 2876.98,
            "XAGUSD.GSW": 32.874,
            "XPTUSD.GSW": 1004.2814,
            "SGD": 1.35,
        };
    }
}

let save = new SaveMetalStrategy();
save.execute({});

module.exports = SaveMetalStrategy;