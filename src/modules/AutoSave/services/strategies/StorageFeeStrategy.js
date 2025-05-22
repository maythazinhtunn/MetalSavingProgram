const { Storage_Fee_Configuration } = require('../../../../models');
const transactionService = require("../../../Transactions/services/transactionService");
const traderId = require("../../../Transactions/services/tradeIdService")
const walletService = require("../../../Wallet/services/walletService");
const livePrice = require("../../../LivePrice/liveprice");
const ExchangeRateService = require("../../../ExchangeRate/services/ExchangeRateService")
const storageFeeServices = require("../../../StorageFee/services/storageFeeServices")

const moment = require("moment"); 
class StorageFeeStrategy {

    constructor() {
        this.priceData = null; // Initialize price as null
        this.sourceWalletExRate = null;
        this.sourceWalletExRateID = null;
        this.walletExRate = null;
        this.walletExRateID = null;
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
            // this.priceData  = await livePrice.readDataFromFile();
            this.priceData  = await ExchangeRateService.transformExchangeRates();

            console.log("10AM Price Data:", JSON.stringify(this.priceData , null, 2));
        
            // Retrieve wallet balance and unit
            const storageWalletBalance = storageFeeWallet.balance;
            const metalUnit = storageFeeWallet.unit; 
            const exchangeKey = `${metalUnit}USD`; // Construct exchange key
        
            // Ensure the exchange rate exists in price data
            if (!this.priceData || !this.priceData[exchangeKey].ask_price) {
                console.error(`Error: Exchange rate for ${exchangeKey} not found.`);
                continue;
            }
        
            console.log(`Storage Fee For Wallet : ${storageWalletBalance}`);

            this.walletExRateID = this.priceData[exchangeKey].exchange_rate_id;
            this.walletExRate = this.priceData[exchangeKey].ask_price;

            // Convert storage wallet balance to USD using 10AM price
            const storageWalletBalanceUSD = storageWalletBalance  * storageFee.rate * this.priceData[exchangeKey].ask_price;
            console.log(`Storage Fee For Wallet with USD: ${storageWalletBalanceUSD}`);

            // Determine total days in the current year (leap year check)
            const totalDaysInYear = moment().isLeapYear() ? 366 : 365;
        
            // Calculate daily storage fees
            let dailyStorageFee = storageWalletBalanceUSD / totalDaysInYear;
            
            // Log calculated daily storage fee
            console.log(`Daily Storage Fee: ${dailyStorageFee.toFixed(12)} USD`);

            // Number of Days in this month 
            // const noOfDays = this.countDaysForLastMonth();

            // StorageFeeChargesForMonth
            // const storageFeesForLastMonth = noOfDays * dailyStorageFee

            // console.log(`Storage Fee For Last Month: ${storageFeesForLastMonth}`);

            // // Calculate Storage fees from  source wallet
            // const sourceWalletUnit = sourceWallet.unit
            
            // // let storageFeesForLastMonthSource = storageFeesForLastMonth

            // if ( sourceWalletUnit === "SGD" || sourceWalletUnit === "MYR"){
            //     this.sourceWalletExRateID = this.priceData[`USD${sourceWalletUnit}`].exchange_rate_id
            //     this.sourceWalletExRate = this.priceData[`USD${sourceWalletUnit}`].ask_price;
            //     dailyStorageFee = dailyStorageFee * this.sourceWalletExRate 

            // } else if (sourceWalletUnit === "XAU" || sourceWalletUnit === "XAG" || sourceWalletUnit === "XPT"){
            //     this.sourceWalletExRateID = this.priceData[`${sourceWalletUnit}USD`].exchange_rate_id
            //     this.sourceWalletExRate = this.priceData[`${sourceWalletUnit}USD`].ask_price
            //     dailyStorageFee = dailyStorageFee * this.this.sourceWalletExRate
            
            // } else if (sourceWalletUnit === "USD"){
            //     this.sourceWalletExRateID = this.priceData[exchangeKey].exchange_rate_id
            //     this.sourceWalletExRate = this.priceData[exchangeKey].ask_price
            //     dailyStorageFee = dailyStorageFee
            
            // } else {
            //     console.error(`Error: Exchange rate for ${sourceWalletUnit} not found.`);
            //     continue;
            // }

            // const primaryWalletTargetUnit = await walletService.getPrimaryWallet(`${sourceWalletUnit}_Wallet`);

            await this.processStorageFeeCollect(dailyStorageFee, storageFee);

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

    async processStorageFeeCollect(dailyStorageFee, storageFee) {
        if (dailyStorageFee <= 0) return;
    
        try {
            // await this.performWalletTransfer(sourceWallet, primaryWalletTargetUnit, sourceWalletUnit, dailyStorageFee);
            // await this.recordTransactions(sourceWallet, primaryWalletTargetUnit, dailyStorageFee);
            
            await this.updateStorageFees(storageFee, dailyStorageFee);
        } catch (error) {
            console.error("Error processing storage fee collect:", error);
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
            await transactionService.createTransactionForStorageFee(
                txn.wallet_id, txn.gsc_id, txn.description, txn.amount, txn.reference_wallet_id, txn.type
            );
        }
    }
    
    // Function to update storage fees
    async updateStorageFees(storageFee, dailyStorageFee) {
        let total_fees_due = parseFloat(storageFee.total_fees_due) + parseFloat(dailyStorageFee);
        total_fees_due = parseFloat(total_fees_due.toFixed(12));  // Ensure precision

        const storage_cache_entry = {
            exchange_rate_id: this.walletExRateID,
            exchange_rate_price: this.walletExRate,
            storage_fee: parseFloat(dailyStorageFee).toFixed(12),
            date: new Date()  // Correct date handling
        };

        // If storage_cache is an array, append new entry instead of overwriting
        const existingCache = storageFee.storage_cache || [];  // Ensure it's an array
        const updatedCache = [...existingCache, storage_cache_entry];

        // Include storage_cache in update
        const update_data = { 
            total_fees_due, 
            storage_cache: updatedCache 
        };

        const filters = { wallet_id: storageFee.wallet_id };

        // Perform update operation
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