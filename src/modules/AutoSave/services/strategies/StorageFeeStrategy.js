const { Storage_Fee_Configuration } = require('../../../../models');
const transactionService = require("../../../Transactions/services/transactionService");
const walletService = require("../../../Wallet/services/walletService");

class StorageFeeStrategy {
    async execute(data={}) {
        let storageFees = await this.getAllStorageFees();
        const primaryWallet = await walletService.getPrimaryWallet();

        for(let storageFee of storageFees) {    
            const userWallet = await walletService.getWalletById(storageFee.Wallet_ID);

            const units = userWallet[storageFee.Source_Unit]
            const storageFeeUnit = units * storageFee.Rate
            let dailyStorageFee = storageFeeUnit / 365;
            let numberOfDays = this.countDaysForCurrentMonth();
            let storageFeeForCurrentMonth = numberOfDays * dailyStorageFee;


            await walletService.walletToWalletTransfer(
                primaryWallet.Wallet_ID,
                storageFee.Wallet_ID,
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

        await this.updatePrimary();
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
    
    countDaysForCurrentMonth(){
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1; // JavaScript months are 0-based
        return new Date(year, month, 0).getDate();
    }
}


let s = new StorageFeeStrategy();
s.execute();


module.exports = StorageFeeStrategy;