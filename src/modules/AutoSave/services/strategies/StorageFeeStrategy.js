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
            const storageFeeUnitForEachMonth = (storageFeeUnit / 12).toFixed(5);

            await walletService.walletToWalletTransfer(
                primaryWallet.Wallet_ID,
                storageFee.Wallet_ID,
                storageFeeUnitForEachMonth,
                storageFee.Source_Unit 
            );

            await transactionService.createTransactionForAutoSave(
                storageFee.Wallet_ID,
                userWallet == null ? '0' : userWallet.GSC_ID,
                storageFee.Source_Unit,
                storageFeeUnitForEachMonth,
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
    
}


let s = new StorageFeeStrategy();
s.execute();


module.exports = StorageFeeStrategy;