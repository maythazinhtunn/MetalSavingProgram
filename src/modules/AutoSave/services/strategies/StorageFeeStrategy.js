const { Storage_Fee_Configuration } = require('../../../../models');
const transactionService = require("../../../Transactions/services/transactionService");
const walletService = require("../../../Wallet/services/walletService");

class StorageFeeStrategy {
    async execute(data={}) {
        let storageFees = await this.getAllStorageFees();
        const primaryWallet = await walletService.getPrimaryWallet();

        for(let storageFee of storageFees) {    
            const userWallet = await walletService.getWalletById(storageFee.Wallet_ID);

            let storageFeeForCurrentMonth;
            if(storageFee.Source_Unit == storageFee.Unit){
                const user_choose_pay_units = userWallet[storageFee.Source_Unit]
                const storageFeeUnit = user_choose_pay_units * storageFee.Rate
                let dailyStorageFee = storageFeeUnit / 365;
                let numberOfDays = this.countDaysForCurrentMonth();
                storageFeeForCurrentMonth = numberOfDays * dailyStorageFee;
            }else {

                //user choose unit different unit
                const units_user_choose_to_pay_storagefee = userWallet[storageFee.Source_Unit]

                //get user save metal storage fee
                const storagefee_amount_of_save_metal = userWallet[storageFee.Unit] * storageFee.Rate

                //get exchange rate                
                const exchangeRate = await this.getExchangeRate(storageFee.Source_Unit, storageFee.Unit);

                //convert user save metal storage fee to target unit
                const convertedStorageFeeUnit = storagefee_amount_of_save_metal * exchangeRate;

                //get daily storage fee in target unit
                let dailyStorageFee = convertedStorageFeeUnit / 365;

                //get number of days in current month
                let numberOfDays = this.countDaysForCurrentMonth();

                //calculate the storage fee in month
                storageFeeForCurrentMonth = numberOfDays * dailyStorageFee;
            }


            await walletService.walletToWalletTransfer(
                storageFee.Wallet_ID,
                primaryWallet.Wallet_ID,
                storageFeeForCurrentMonth,
                storageFee.Source_Unit 
            );

            await transactionService.createTransactionForAutoSave(
                storageFee.Wallet_ID,
                userWallet == null ? '0' : userWallet.GSC_ID,
                storageFee.Source_Unit,
                storageFeeForCurrentMonth,
                storageFee.Source_Unit,
                'CR'
            );
        }

        // await this.updatePrimary();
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
                    'DR'
                );
            }

            await transactionService.updateTradeID();
        } catch (error) {
            console.error("Error updating primary wallet:", error);
        }
    }



    async getAllStorageFees() {
        return await Storage_Fee_Configuration.findAll({
            raw: true,
        });
    }

    async getExchangeRate(payUnit, saveUnit) {
        if(payUnit == 'USD' || payUnit == 'SGD') {
            
        }

        return 1;
    }
    
    countDaysForCurrentMonth(){
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1; // JavaScript months are 0-based
        return new Date(year, month, 0).getDate();
    }

    get10AmPrices() {
        this.price = {
            "XAUSGD.GSW": 3572.051,
            "XAGSGD.GSW": 41.74945,
            "XPTSGD.GSW": 1294.112,
            "XAUUSD.GSW": 2876.98,
            "XAGUSD.GSW": 32.874,
            "XPTUSD.GSW": 1004.2814,
            "SGD": 1.35,
        };
    }
}


let s = new StorageFeeStrategy();
s.execute();


module.exports = StorageFeeStrategy;