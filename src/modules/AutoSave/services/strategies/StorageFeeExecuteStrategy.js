const { Storage_Fee_Configuration } = require('../../../../models');
const transactionService = require("../../../Transactions/services/transactionService");
const walletService = require("../../../Wallet/services/walletService");
const livePrice = require("../../../LivePrice/liveprice");
const ExchangeRateService = require("../../../ExchangeRate/services/ExchangeRateService")
const storageFeeServices = require("../../../StorageFee/services/storageFeeServices")
const tradeIdService = require("../../../Transactions/services/tradeIdService")
class StorageFeeExecuteStrategy {

    constructor() {
        this.priceData = null; // Initialize price as null
        this.total_fees_due = null;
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
                
                this.priceData  = await ExchangeRateService.transformExchangeRates();

                // Retrieve wallet details
                const [sourceWallet, storageFeeWallet] = await this.getWallets(storageFee);
    
                if (!sourceWallet || !storageFeeWallet) {
                    console.error(`Error: Missing wallet data for storage fee entry with wallet_id: ${storageFee.wallet_id}`);
                    continue;
                }
    
                const total_fees_due = parseFloat(storageFee.total_fees_due);
                const sourceWalletUnit = sourceWallet.unit;             

                if ( sourceWalletUnit === "SGD" || sourceWalletUnit === "MYR"){
                    this.sourceWalletExRateID = this.priceData[`USD${sourceWalletUnit}`].exchange_rate_id
                    this.sourceWalletExRate = this.priceData[`USD${sourceWalletUnit}`].ask_price;
                    this.total_fees_due = total_fees_due * this.sourceWalletExRate 
                // 
                } else if (sourceWalletUnit === "XAU" || sourceWalletUnit === "XAG" || sourceWalletUnit === "XPT"){
                    this.sourceWalletExRateID = this.priceData[`${sourceWalletUnit}USD`].exchange_rate_id
                    this.sourceWalletExRate = this.priceData[`${sourceWalletUnit}USD`].ask_price
                    this.total_fees_due = total_fees_due * this.this.sourceWalletExRate
                // 
                } else if (sourceWalletUnit === "USD"){
                    this.total_fees_due = total_fees_due
                // 
                } else {
                    console.error(`Error: Exchange rate for ${sourceWalletUnit} not found.`);
                    continue;
                }
                // 



                // Retrieve the primary wallet for the target unit
                const primaryWalletTargetUnit = await this.getPrimaryWalletTargetUnit(sourceWalletUnit);
                    
                await this.processStorageFeeExecute(sourceWallet, primaryWalletTargetUnit, storageFee);
            }
        } catch (error) {
            console.error("Error executing storage fee process:", error);
        }
    }
    
    async processStorageFeeExecute(sourceWallet, primaryWalletTargetUnit, storageFee) {
        if (this.total_fees_due <= 0) return;
        
        try {
            await this.handleWalletTransfer(sourceWallet, primaryWalletTargetUnit, this.total_fees_due);
            await this.handleTransactions(sourceWallet, primaryWalletTargetUnit, this.total_fees_due);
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
            total_fees_due: 0, 
            storage_cache: [],
            fees_collected_at: new Date().toISOString()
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