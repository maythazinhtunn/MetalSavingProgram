const walletService = require("../../../Wallet/services/walletService");
const transactionService = require("../../../Transactions/services/transactionService");
const { getAllAvailablePlanAutoSaves, getAllAvailableGoalAutoSaves,getAutoSavePlanModeById , updateTotalCollectFreq } = require("../../repositories/autoSaveRepository");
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
            this.price = await livePrice.readDataFromFile()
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
            await this.updatePrimary();
        } catch (error) {
            console.error("Error executing SaveMetalStrategy:", error);
            
        }
    }

    // async updatePrimary() {
    //     try {
    //         const primaryWallet = await walletService.getPrimaryWallet();
    //         const tradeId = await transactionService.getTradeID();
    //         const transactions = await transactionService.getTransactionByTradeId(tradeId);
    //         const amounts = transactionService.calculate_total_amount(transactions);

    //         for (const [unit, amount] of Object.entries(amounts)) {

    //             if(unit === 'XAU' || unit === 'XAG' || unit === 'XPT'){
    //                 await transactionService.createTransactionForAutoSave(
    //                     primaryWallet.Wallet_ID,
    //                     primaryWallet.GSC_ID,
    //                     unit,
    //                     amount,
    //                     'SGD',
    //                     'CR'
    //                 );
    //             }else{
    //                 await transactionService.createTransactionForAutoSave(
    //                     primaryWallet.Wallet_ID,
    //                     primaryWallet.GSC_ID,
    //                     unit,
    //                     amount,
    //                     'SGD',
    //                     'DR'
    //                 );
    //             }
    //         }

    //         await transactionService.updateTradeID();
    //     } catch (error) {
    //         console.error("Error updating primary wallet:", error);
    //     }
    // }

    async updatePrimary() {
    try {
        // const primaryWallet = await walletService.getPrimaryWallet();
        const tradeId = await transactionService.getTradeID();
        const transactions = await transactionService.getTransactionByTradeId(tradeId);
        const amounts = await transactionService.calculate_total_amount(transactions);

        console.log(JSON.stringify(amounts, null, 2));
        for (const unit in amounts.CR) {
            const primaryWallet = await walletService.getPrimaryWallet(`${unit}_Wallet`);
            await transactionService.createTransactionForAutoSave(
                primaryWallet.wallet_id,
                primaryWallet.gsc_id,
                unit,
                amounts.CR[unit],
                '',
                'DR'
            );
        }
        
        for (const unit in amounts.DR) {
            const primaryWallet = await walletService.getPrimaryWallet(`${unit}_Wallet`);
            await transactionService.createTransactionForAutoSave(
                primaryWallet.wallet_id,
                primaryWallet.gsc_id,
                unit,
                amounts.DR[unit],
                '',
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

            const { plan_id, source_wallet_id, source_amount, destination_wallet_id, frequency, remaining_frequency, total_collect , status} = autoSave;
            const userSourceWallet = await walletService.getWalletById(source_wallet_id);
            const userDestWallet = await walletService.getWalletById(destination_wallet_id);


            let Source_Unit = userSourceWallet.unit;
            let Target_Unit = userDestWallet.unit;

            const primaryWalletSource_Unit = await walletService.getPrimaryWallet(`${Source_Unit}_Wallet`);
            const primaryWalletTarget_Unit = await walletService.getPrimaryWallet(`${Target_Unit}_Wallet`);

            
            // Calculate daily save amount
            let dailySaveAmount = source_amount / frequency;
            let dailySaveAmountSGD = 0

            console.log("DailySaveAmount"+dailySaveAmount )
            if (Source_Unit === 'USD') {
                dailySaveAmountSGD = dailySaveAmount * this.price["USDSGD.GS"]; 
            }//need to also add for MYR?
            else{
                dailySaveAmountSGD = dailySaveAmount
            }
            console.log("dailySaveAmount"+dailySaveAmountSGD )

            // Convert to target unit (XAU, XAG, XPT)
            const dailySaveAmountOz = this.convertToTargetUnit(dailySaveAmountSGD, Target_Unit);

            if (primaryWalletTarget_Unit.balance >=  dailySaveAmountOz && userSourceWallet.balance >= dailySaveAmount){
                // Perform wallet transfer from admin to user
                await walletService.walletToWalletTransfer(
                    primaryWalletTarget_Unit.wallet_id,
                    destination_wallet_id,
                    Target_Unit,
                    dailySaveAmountOz
                );
            
                // Perform wallet transfer from user to admin
                await walletService.walletToWalletTransfer(
                    source_wallet_id,
                    primaryWalletSource_Unit.wallet_id,
                    Source_Unit,
                    dailySaveAmount
                );
            
                // Create transaction for metal 
                await transactionService.createTransactionForAutoSave(
                    destination_wallet_id,
                    userDestWallet == null ? '0' : userDestWallet.gsc_id,
                    Target_Unit,
                    dailySaveAmountOz,
                    Source_Unit,
                    'DR'
                );

                // Create transaction for currency
                await transactionService.createTransactionForAutoSave(
                    source_wallet_id,
                    userDestWallet == null ? '0' : userSourceWallet.gsc_id,
                    Target_Unit,
                    dailySaveAmount,
                    Source_Unit,
                    'CR'
                );  

                // Reduce Remaining Frequency count by 1
                let updatedFrequency = remaining_frequency - 1;

                // Update the total collected amount
                let updatedTotalCollect = parseFloat(total_collect || 0) + dailySaveAmountOz;


                // If frequency reaches 0, mark the plan as 'completed'
                let updatedStatus = updatedFrequency === 0 ? 'completed' : status;
                // Update the database
                await updateTotalCollectFreq(plan_id, updatedFrequency, updatedTotalCollect, updatedStatus);
            }
            
    
        } catch (error) {
            console.error("Error saving metal plan:", error);
        }
    }
    

    async saveMetalGoal(autoSave) {
        try {
            const { plan_id, source_wallet_id, destination_wallet_id, target_amount, frequency, remaining_frequency, total_collect, status } = autoSave;
            console.log("plan_id:", plan_id)
            const userDestWallet = await walletService.getWalletById(destination_wallet_id);
            const userSourceWallet = await walletService.getWalletById(source_wallet_id);

            let Source_Unit = userSourceWallet.unit;
            let Target_Unit = userDestWallet.unit;

            // Calculate daily save amount in ounces
            const dailySaveAmountOz = target_amount / frequency;

            let dailySaveAmountSGD = 0;

            // Convert to SGD based on the Target_Unit
            if (Target_Unit === "XAU" || Target_Unit === "XAG" || Target_Unit === "XPT") {
                let target_metal_concat = Target_Unit + "SGD.GSW";
                dailySaveAmountSGD = dailySaveAmountOz * this.price[target_metal_concat];
            }
            
            let dailySaveAmount = dailySaveAmountSGD;
            if (Source_Unit === "XAU" || Source_Unit === "XAG" || Source_Unit === "XPT") {
                let target_metal_concat = Source_Unit + "SGD.GSW";
                dailySaveAmount = dailySaveAmountSGD / this.price[target_metal_concat];
            } else if (Source_Unit === "USD") { 
                dailySaveAmount = dailySaveAmountSGD / this.price["USDSGD.GS"];
            } else {
                throw new Error(`Unsupported Source_Unit: ${Source_Unit}`);
            }
            

            // Get primary wallet for the Target_Unit
            const primaryWalletSource_Unit = await walletService.getPrimaryWallet(`${Source_Unit}_Wallet`);
            const primaryWalletTarget_Unit = await walletService.getPrimaryWallet(`${Target_Unit}_Wallet`);
            
            console.log("primaryWalletTarget_Unit.balance:"+primaryWalletTarget_Unit.balance)
            console.log("dailySaveAmountOz:"+dailySaveAmountOz)
            console.log("userSourceWallet.balance:"+userSourceWallet.balance)
            console.log("dailySaveAmount"+dailySaveAmount)

            if (primaryWalletTarget_Unit.balance >=  dailySaveAmountOz && userSourceWallet.balance >= dailySaveAmount){
                // Transfer from admin to user in Target_Unit
                await walletService.walletToWalletTransfer(
                    primaryWalletTarget_Unit.wallet_id,
                    destination_wallet_id,
                    Target_Unit,
                    dailySaveAmountOz
                );

                // Transfer from user to admin in Source_Unit
                await walletService.walletToWalletTransfer(
                    source_wallet_id,
                    primaryWalletSource_Unit.wallet_id,
                    Source_Unit,
                    dailySaveAmount
                );    

                // Create transaction for user's target  
                await transactionService.createTransactionForAutoSave(
                    destination_wallet_id,
                    userDestWallet == null ? '0' : userDestWallet.gsc_id,
                    Target_Unit,
                    dailySaveAmountOz,
                    Source_Unit,
                    'DR'
                );

                // Create transaction for user's source
                await transactionService.createTransactionForAutoSave(
                    source_wallet_id,
                    userDestWallet == null ? '0' : userDestWallet.gsc_id,
                    Target_Unit,
                    dailySaveAmount,
                    Source_Unit,
                    'CR'
                );  
                // Reduce Remaining Frequency count by 1
                let updatedFrequency = remaining_frequency - 1
                // Update the total collected amount
                let updatedTotalCollect = parseFloat(total_collect || 0) + dailySaveAmountOz;
            
                // If frequency reaches 0, mark the plan as 'completed'
                let updatedStatus = updatedFrequency === 0 ? 'completed' : status;
            
                // Update the database
                await updateTotalCollectFreq(plan_id, updatedFrequency, updatedTotalCollect, updatedStatus, "goal");
                }
            else {
                console.error("Insufficient balance: Cannot complete auto-save transaction.");
                console.log(`Required: ${dailySaveAmountOz} ${Target_Unit}, ${dailySaveAmount} ${Source_Unit}`);
                console.log(`Available: ${primaryWalletTarget_Unit.balance} ${Target_Unit}, ${userSourceWallet.balance} ${Source_Unit}`);
            }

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
}


module.exports = SaveMetalStrategy;