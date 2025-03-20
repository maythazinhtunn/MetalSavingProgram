const { Storage_Fee_Configuration } = require('../../../../models');
const transactionService = require("../../../Transactions/services/transactionService");
const walletService = require("../../../Wallet/services/walletService");
const livePrice = require("../../../LivePrice/liveprice");
const storageFeeServices = require("../../../StorageFee/services/storageFeeServices")
const tradeIdService = require("../../../Transactions/services/tradeIdService")
class StorageFeeExecuteStrategy {

    constructor() {
        this.priceData = null; // Initialize price as null
        console.log("inside constructor")
    }

    async execute(data) {
        try {
            const storageFees = await this.getAllStorageFees();
    
            for (const storageFee of storageFees) {
                if (this.shouldSkipProcessing(storageFee)) {
                    console.log(`Skipping storage fee with wallet_id: ${storageFee.wallet_id} as total_fees_due is 0`);
                    continue;
                }
    
                console.log("Processing storage fee:", storageFee);
    
                // Retrieve wallet details
                const [sourceWallet, storageFeeWallet] = await this.getWallets(storageFee);
    
                if (!sourceWallet || !storageFeeWallet) {
                    console.error(`Error: Missing wallet data for storage fee entry with wallet_id: ${storageFee.wallet_id}`);
                    continue;
                }
    
                const total_fees_due = parseFloat(storageFee.total_fees_due);
                const sourceWalletUnit = sourceWallet.unit;
    
                // Retrieve the primary wallet for the target unit
                const primaryWalletTargetUnit = await this.getPrimaryWalletTargetUnit(sourceWalletUnit);
                    
                await this.processStorageFeeExecute(sourceWallet, primaryWalletTargetUnit, total_fees_due , storageFee);
            }
        } catch (error) {
            console.error("Error executing storage fee process:", error);
        }
    }
    
    async processStorageFeeExecute(sourceWallet, primaryWalletTargetUnit, total_fees_due, storageFee) {
        if (total_fees_due <= 0) return;
        
        try {
            await this.handleWalletTransfer(sourceWallet, primaryWalletTargetUnit, total_fees_due);
            await this.handleTransactions(sourceWallet, primaryWalletTargetUnit, total_fees_due);
            await this.updateStorageFees(storageFee);
        } catch (error) {
            console.error("Error processing storage fee execute:", error);
            // Optionally rethrow or handle the failure case
        }
    }
    
    // Check if we should skip processing for a storage fee
    shouldSkipProcessing(storageFee) {
        return storageFee.total_fees_due === 0;
    }
    
    // Retrieve wallet details for source and storage fee wallet
    async getWallets(storageFee) {
        return await Promise.all([
            walletService.getWalletById(storageFee.source_wallet_id),
            walletService.getWalletById(storageFee.wallet_id)
        ]);
    }
    
    // Retrieve the primary wallet for the target unit
    async getPrimaryWalletTargetUnit(sourceWalletUnit) {
        return await walletService.getPrimaryWallet(`${sourceWalletUnit}_Wallet`);
    }
    
    // Handle wallet transfer from user to admin
    async handleWalletTransfer(sourceWallet, primaryWalletTargetUnit, total_fees_due) {
        await walletService.walletToWalletTransfer(
            sourceWallet.wallet_id,
            primaryWalletTargetUnit.wallet_id,
            sourceWallet.unit,
            total_fees_due
        );
    }
    
    // Handle transactions for user and admin
    async handleTransactions(sourceWallet, primaryWalletTargetUnit, total_fees_due) {
        await Promise.all([
            transactionService.createTransactionForStorageFee(
                sourceWallet.wallet_id,
                sourceWallet.gsc_id,
                "StorageFee",
                total_fees_due,
                sourceWallet.wallet_id,
                "CR"
            ),
            transactionService.createTransactionForStorageFee(
                primaryWalletTargetUnit.wallet_id,
                primaryWalletTargetUnit.gsc_id,
                "StorageFee",
                total_fees_due,
                primaryWalletTargetUnit.wallet_id,
                "DR"
            ),
            tradeIdService.updateTradeID("STR")
        ]);
    }
    
    // Update the storage fee record to reset total_fees_due to 0

    async updateStorageFees(storageFee) {
        const update_data = { 
            total_fees_due: 0 , 
            fees_collected_at: new Date() 
        };
        const filters = { wallet_id: storageFee.wallet_id };
    
        console.log("Updating Storage Fees with:", { filters, update_data });
    
        try {
            const storageFeeUpdate = await storageFeeServices.updateStorageFee(filters, update_data);
    
            if (!storageFeeUpdate) {
                console.error("Failed to update storage fees:", filters, update_data);
            } else {
                console.log("StorageFeeUpdateResult:", storageFeeUpdate);
            }
        } catch (error) {
            console.error("Error updating storage fees:", error);
        }
    }

    
    // async execute(data) {
    //     let storageFees = await this.getAllStorageFees();

    //     for (const storageFee of storageFees) {  
    //         console.log(storageFee)  
    //         // Retrieve wallets related to the storage fee
    //         const sourceWallet = await walletService.getWalletById(storageFee.source_wallet_id);
    //         const storageFeeWallet = await walletService.getWalletById(storageFee.wallet_id);
            
    //         // Ensure wallet data exists before proceeding
    //         if (!storageFeeWallet || !sourceWallet) {
    //             console.error("Error: Wallet data is missing for storage fee entry.");
    //             continue; // Skip this iteration if data is missing
    //         }
        
    //         // Fetch live metal prices
    //         this.priceData  = await livePrice.readDataFromFile();
    //         console.log("Live Price Data:", JSON.stringify(this.priceData , null, 2));
        
    //         // Retrieve wallet balance and unit
    //         const storageWalletBalance = storageFeeWallet.balance;
    //         const metalUnit = storageFeeWallet.unit; // Example: "GOLD"
    //         const exchangeRateKey = `${metalUnit}USD.GSW`; // Construct exchange key
        
    //         // Ensure the exchange rate exists in price data
    //         if (!this.priceData [exchangeRateKey]) {
    //             console.error(`Error: Exchange rate for ${exchangeRateKey} not found.`);
    //             continue;
    //         }
        
    //         // Convert storage wallet balance to USD using live price
    //         const storageWalletBalanceUSD = storageWalletBalance * this.priceData[exchangeRateKey];
    //         console.log(`Storage Fee For storageWalletBalanceUSD: ${storageWalletBalanceUSD}`);

    //         // Determine total days in the current year (leap year check)
    //         const totalDaysInYear = moment().isLeapYear() ? 366 : 365;
        
    //         // Calculate daily storage fees
    //         const dailyStorageFee = storageWalletBalanceUSD / totalDaysInYear;
            
    //         // Log calculated daily storage fee
    //         console.log(`Daily Storage Fee: ${dailyStorageFee.toFixed(2)} USD`);

    //         // Number of Days in this month 
    //         const noOfDays = this.countDaysForLastMonth();

    //         // StorageFeeChargesForMonth
    //         const storageFeesForLastMonth = noOfDays * dailyStorageFee

    //         console.log(`Storage Fee For Last Month: ${storageFeesForLastMonth}`);

    //         // Calculate Storage fees from  source wallet
    //         const sourceWalletUnit = sourceWallet.unit
            
    //         let storageFeesForLastMonthSource = storageFeesForLastMonth

    //         if ( sourceWalletUnit === "SGD" ){

    //             storageFeesForLastMonthSource = storageFeesForLastMonth * this.priceData[exchangeRateKey]

    //         } else if (sourceWalletUnit === "XAU" || sourceWalletUnit === "XAG" || sourceWalletUnit === "XPT"){
                
    //             storageFeesForLastMonthSource = storageFeesForLastMonth * this.priceData[`${sourceWalletUnit}USD.GSW]`]
            
    //         } 
    //         else if (sourceWalletUnit === "USD"){
                
    //             storageFeesForLastMonthSource = storageFeesForLastMonthSource
            
    //         }else {
    //             console.error(`Error: Exchange rate for ${sourceWalletUnit} not found.`);
    //             continue;
    //         }

    //         const primaryWalletTargetUnit = await walletService.getPrimaryWallet(`${sourceWalletUnit}_Wallet`);

    //         // wallet transfer from user to admin
    //         await walletService.walletToWalletTransfer(
    //             sourceWallet.wallet_id,
    //             primaryWalletTargetUnit.wallet_id,
    //             sourceWalletUnit,
    //             storageFeesForLastMonthSource
    //         );

    //         // transaction for user
    //         await transactionService.createTransactionForAutoSave(
    //             sourceWallet.wallet_id,
    //             sourceWallet.gsc_id,
    //             primaryWalletTargetUnit.unit,
    //             storageFeesForLastMonthSource,
    //             sourceWallet.unit,
    //             'CR'
    //         );

    //         // transaction for admin
    //         await transactionService.createTransactionForAutoSave(
    //             primaryWalletTargetUnit.wallet_id,
    //             primaryWalletTargetUnit.gsc_id,
    //             sourceWallet.unit,
    //             storageFeesForLastMonthSource,
    //             primaryWalletTargetUnit.unit,
    //             'DR'
    //         );

    //     }
        
    // }

    async updatePrimary() {
        try {
            const primaryWallet = await walletService.getPrimaryWallet();
            const tradeId = await tradeIdService.getTradeID();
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
}


module.exports = StorageFeeExecuteStrategy;