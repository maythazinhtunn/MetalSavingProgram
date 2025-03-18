const { Storage_Fee_Configuration } = require('../../../../models');
const transactionService = require("../../../Transactions/services/transactionService");
const walletService = require("../../../Wallet/services/walletService");
const livePrice = require("../../../LivePrice/liveprice");
const storageFeeServices = require("../../../StorageFee/services/storageFeeServices")

const moment = require("moment"); 
class StorageFeeStrategy {

    constructor() {
        this.priceData = null; // Initialize price as null
        console.log("inside constructor")
    }

    async execute(data) {
        let storageFees = await this.getAllStorageFees();

        for (const storageFee of storageFees) {  
            console.log(storageFee)  
            // Retrieve wallets related to the storage fee
            const sourceWallet = await walletService.getWalletById(storageFee.source_wallet_id);
            const storageFeeWallet = await walletService.getWalletById(storageFee.wallet_id);
            
            // Ensure wallet data exists before proceeding
            if (!storageFeeWallet || !sourceWallet) {
                console.error("Error: Wallet data is missing for storage fee entry.");
                continue; // Skip this iteration if data is missing
            }
        
            // Fetch live metal prices
            this.priceData  = await livePrice.readDataFromFile();
            console.log("Live Price Data:", JSON.stringify(this.priceData , null, 2));
        
            // Retrieve wallet balance and unit
            const storageWalletBalance = storageFeeWallet.balance;
            const metalUnit = storageFeeWallet.unit; // Example: "GOLD"
            const exchangeRateKey = `${metalUnit}USD.GSW`; // Construct exchange key
        
            // Ensure the exchange rate exists in price data
            if (!this.priceData [exchangeRateKey]) {
                console.error(`Error: Exchange rate for ${exchangeRateKey} not found.`);
                continue;
            }
        
            // Convert storage wallet balance to USD using live price
            const storageWalletBalanceUSD = storageWalletBalance * this.priceData[exchangeRateKey];
            console.log(`Storage Fee For Wallet with USD: ${storageWalletBalanceUSD}`);

            // Determine total days in the current year (leap year check)
            const totalDaysInYear = moment().isLeapYear() ? 366 : 365;
        
            // Calculate daily storage fees
            let dailyStorageFee = storageWalletBalanceUSD / totalDaysInYear;
            
            // Log calculated daily storage fee
            console.log(`Daily Storage Fee: ${dailyStorageFee.toFixed(5)} USD`);

            // Number of Days in this month 
            // const noOfDays = this.countDaysForLastMonth();

            // StorageFeeChargesForMonth
            // const storageFeesForLastMonth = noOfDays * dailyStorageFee

            // console.log(`Storage Fee For Last Month: ${storageFeesForLastMonth}`);

            // Calculate Storage fees from  source wallet
            const sourceWalletUnit = sourceWallet.unit
            
            // let storageFeesForLastMonthSource = storageFeesForLastMonth

            if ( sourceWalletUnit === "SGD" ){

                dailyStorageFee = dailyStorageFee * this.priceData[exchangeRateKey]

            } else if (sourceWalletUnit === "XAU" || sourceWalletUnit === "XAG" || sourceWalletUnit === "XPT"){
                
                dailyStorageFee = dailyStorageFee * this.priceData[`${sourceWalletUnit}USD.GSW]`]
            
            } 
            else if (sourceWalletUnit === "USD"){
                                
                dailyStorageFee = dailyStorageFee
            
            }else {
                console.error(`Error: Exchange rate for ${sourceWalletUnit} not found.`);
                continue;
            }

            const primaryWalletTargetUnit = await walletService.getPrimaryWallet(`${sourceWalletUnit}_Wallet`);

            await this.processStorageFee(sourceWallet, primaryWalletTargetUnit, sourceWalletUnit, dailyStorageFee, storageFee);


            // if (dailyStorageFee > 0){
            //     // wallet transfer from user to admin
            //     await walletService.walletToWalletTransfer(
            //         sourceWallet.wallet_id,
            //         primaryWalletTargetUnit.wallet_id,
            //         sourceWalletUnit,
            //         dailyStorageFee
            //     );
            //     // transaction for user
            //     await transactionService.createTransactionForAutoSave(
            //         sourceWallet.wallet_id,
            //         sourceWallet.gsc_id,
            //         "StorageFees_",
            //         dailyStorageFee,
            //         sourceWallet.wallet_id,
            //         'CR'
            //     );

            //     // transaction for admin
            //     await transactionService.createTransactionForAutoSave(
            //         primaryWalletTargetUnit.wallet_id,
            //         primaryWalletTargetUnit.gsc_id,
            //         "StorageFees_",
            //         dailyStorageFee,
            //         primaryWalletTargetUnit.wallet_id,
            //         'DR'
            // );

            // try {
            //     let total_fees_due = parseFloat(storageFee.total_fees_due) + parseFloat(dailyStorageFee);
            //     total_fees_due = parseFloat(total_fees_due.toFixed(5));  // Ensure precision before update
            
            //     const update_data = { total_fees_due };
                
            //     // Dynamic filter condition
            //     const filters = { wallet_id: storageFee.wallet_id };
            
            //     console.log("Updating Storage Fees with:", { filters, update_data });
            
            //     const storageFeeUpdate = await storageFeeServices.updateStorageFee(filters, update_data);
                
            //     if (!storageFeeUpdate) {
            //         console.error("Failed to update storage fees:", filters, update_data);
            //     } else {
            //         console.log("StorageFeeUpdateResult:", storageFeeUpdate);
            //     }
            // } catch (error) {
            //     console.error("Error updating storage fees:", error);
            // }
            // }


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
    
    
    countDaysForLastMonth() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth(); // Get last month (JavaScript months are 0-based)
    
        return new Date(year, month, 0).getDate(); 
    }
    
    countDaysForCurrentMonth(){
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1; // JavaScript months are 0-based
        return new Date(year, month, 0).getDate();
    }

    async get10AmPrices() {
        return await livePrice.readDataFromFile();
    }

    async processStorageFee(sourceWallet, primaryWalletTargetUnit, sourceWalletUnit, dailyStorageFee, storageFee) {
        if (dailyStorageFee <= 0) return;
    
        try {
            await this.performWalletTransfer(sourceWallet, primaryWalletTargetUnit, sourceWalletUnit, dailyStorageFee);
            await this.recordTransactions(sourceWallet, primaryWalletTargetUnit, dailyStorageFee);
            await this.updateStorageFees(storageFee, dailyStorageFee);
        } catch (error) {
            console.error("Error processing storage fee:", error);
        }
    }
    
    // Function to handle wallet-to-wallet transfer
    async performWalletTransfer(sourceWallet, primaryWalletTargetUnit, sourceWalletUnit, dailyStorageFee) {
        await walletService.walletToWalletTransfer(
            sourceWallet.wallet_id,
            primaryWalletTargetUnit.wallet_id,
            sourceWalletUnit,
            dailyStorageFee
        );
    }
    
    // Function to record transactions for user and admin
    async recordTransactions(sourceWallet, primaryWalletTargetUnit, dailyStorageFee) {
        const transactions = [
            {
                wallet_id: sourceWallet.wallet_id,
                gsc_id: sourceWallet.gsc_id,
                description: "StorageFees",
                amount: dailyStorageFee,
                reference_wallet_id: sourceWallet.wallet_id,
                type: 'CR',
            },
            {
                wallet_id: primaryWalletTargetUnit.wallet_id,
                gsc_id: primaryWalletTargetUnit.gsc_id,
                description: "StorageFees",
                amount: dailyStorageFee,
                reference_wallet_id: primaryWalletTargetUnit.wallet_id,
                type: 'DR',
            }
        ];
    
        for (const txn of transactions) {
            await transactionService.createTransactionForAutoSave(
                txn.wallet_id, txn.gsc_id, txn.description, txn.amount, txn.reference_wallet_id, txn.type
            );
        }
    }
    
    // Function to update storage fees
    async updateStorageFees(storageFee, dailyStorageFee) {
        let total_fees_due = parseFloat(storageFee.total_fees_due) + parseFloat(dailyStorageFee);
        total_fees_due = parseFloat(total_fees_due.toFixed(5));  // Ensure precision
    
        const update_data = { total_fees_due };
        const filters = { wallet_id: storageFee.wallet_id };
    
        console.log("Updating Storage Fees with:", { filters, update_data });
    
        const storageFeeUpdate = await storageFeeServices.updateStorageFee(filters, update_data);
        
        if (!storageFeeUpdate) {
            console.error("Failed to update storage fees:", filters, update_data);
        } else {
            console.log("StorageFeeUpdateResult:", storageFeeUpdate);
        }
    }
}


// let s = new StorageFeeStrategy();
// s.execute();


module.exports = StorageFeeStrategy;