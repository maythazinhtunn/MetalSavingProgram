const EReadExcelData = require('./readWriteEtl/readAutoSaveData');
const AutoSaveProcessor = require('./AutoSave');
const AutoSaveType = require('./AutoSaveType');
const AutoSaveRepository = require('../repositories/autoSaveRepository')
const transactionService = require("../../Transactions/services/transactionService"); 
const walletService = require("../../Wallet/services/walletService");
const tradeIdService = require("../../Transactions/services/tradeIdService")

const createAutoSave = async (data) => {
  try {
    data.remaining_frequency = data.remaining_frequency ?? data.frequency;
    return await new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.CREATE)).process(data);
  } catch (error) {
    console.error("Service Error:", error.message);
    throw error; // Ensure the error is propagated to the controller
  }
};

const getAllAutoSaveGoalMode = async (page, pageSize) => {
  try {
    let value = await AutoSaveRepository.getAllGoalAutoSaves(page, pageSize);
    return value;
    
  } catch (error) {
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSavePlanMode = async (page, pageSize) => {
  try {

    let value = await AutoSaveRepository.getAllPlanAutoSaves(page, pageSize);
    return value;
    
  } catch (error) {
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
}

const readAutoSaveData = (data) => {
  try {

    let i = 0;

    return true;

  } catch (error) {
    throw new Error(`Error reading AutoSave data: ${error.message}`);
  }
};

const readAllAutoSave = async (page, pageSize) => {
  try {
    const [goalData, planData] = await Promise.all([
      getAllAutoSaveGoalMode(page, pageSize),
      getAllAutoSavePlanMode(page, pageSize),
    ]);

    console.log("Goal Data:", goalData);
    console.log("Plan Data:", planData);

    // Read/process data
    const processedGoals = goalData;
    const processedPlans = planData;

    return {
      goals: processedGoals,
      plans: processedPlans,
    };

  } catch (error) {
    console.error("Error reading all AutoSave data:", error.message);
    throw error;
  }
};


const buyAutoSaveMetal = (data) => {
  try {

    new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.SAVEMETAL)).process(data);;
    return true;

  } catch (error) {
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

const revertAutoSave = async (transactions) => {
  try {
    let results = [];

    // Loop over each transaction ID from data.transactions
    for (const transactionId of transactions) {
      // Query the database for the transaction details
      const result = await transactionService.getTransactionById(transactionId);

      if (!result) {
        console.warn(`Transaction ID ${transactionId} not found.`);
        continue; // Skip if transaction is not found
      }

      const transaction = result;  // assuming result contains the transaction directly
      console.log("transaction", transaction);

      // Perform the necessary logic for reverting the transaction
      const processResult = await processRevTransaction(transaction);
      results.push({ transactionId, status: processResult });
    }

    await tradeIdService.updateTradeID("REV");
    return results;

  } catch (error) {
    throw new Error(`Error reverting AutoSave transactions: ${error.message}`);
  }
};

const processRevTransaction = async (transaction) => {
  try {
    if (!['DR', 'CR'].includes(transaction.dr_cr)) {
      return 'Unknown transaction type';
    }

    console.log(`${transaction.dr_cr} transaction: ${transaction.transaction_id}`);

    const wallet = await walletService.getWalletById(transaction.wallet_id);
    if (!wallet) {
      console.log(`Wallet not found ${transaction.wallet_id}`);
      return `Wallet not found ${transaction.wallet_id}`;
    }

    // Adjust balance based on transaction type
    const amount = parseFloat(transaction.amount);
    const balanceAdjustment = transaction.dr_cr === 'DR' ? -amount : amount;
    const balance = (parseFloat(wallet.balance) + balanceAdjustment).toFixed(5);

    // Update wallet balance
    try {
      await walletService.updateWallet(wallet.wallet_id, { balance });
    } catch (error) {
      console.error(`Error updating wallet ${wallet.wallet_id}:`, error);
      return `Failed to update wallet balance`;
    }

    // Retrieve autosave details
    const filterParams = {
      plan_id: transaction.ref,
      destination_wallet_id: transaction.wallet_id,
      gsc_id: transaction.gsc_id
    };
    console.log("Fileter Params", filterParams)
    const rollbackAutosave = await AutoSaveRepository.getAutoSave(filterParams);
    if (rollbackAutosave) {
      try {
        const updateData = {
          total_collect: rollbackAutosave.total_collect - amount,
          remaining_frequency: parseInt(rollbackAutosave.remaining_frequency) + 1
        };
        console.log("ROLLBACK", transaction.ref)
        await AutoSaveRepository.updateAutoSave(transaction.ref, updateData);
      } catch (error) {
        console.error(`Error updating autosave record:`, error);
      }
    }

    // Create a reverse transaction
    const oppositeDrCr = transaction.dr_cr === 'DR' ? 'CR' : 'DR';
    try {
      const response = await transactionService.createTransactionForRev(
        transaction.wallet_id,
        transaction.gsc_id,
        amount,
        oppositeDrCr,
        transaction.trade_id
      );
      return response.message;
    } catch (error) {
      console.error(`Error creating reversal transaction:`, error);
      return 'Transaction reversal failed';
    }
  } catch (error) {
    console.error('Error processing transaction:', error);
    // throw new Error(`Error processing transaction ${transaction.id}: ${error.message}`);
  }

};


// const processRevTransaction = async (transaction) => {
//   // Process the transaction based on the type
//   if (transaction.dr_cr === 'DR' || transaction.dr_cr === 'CR') {
//     console.log(`${transaction.dr_cr} transaction: ${transaction.id}`);

//     let wallet = await walletService.getWalletById(transaction.wallet_id);
//     if (!wallet) {
//       console.log(`Wallet not found ${transaction.wallet_id}`);
//       return `Wallet not found ${transaction.wallet_id}`;
//     }

//     let balanceAdjustment = transaction.dr_cr === 'DR' 
//       ? -parseFloat(transaction.amount)
//       : parseFloat(transaction.amount);
//     let balance = parseFloat(wallet.balance) + balanceAdjustment;
//     const data = { balance: balance.toFixed(5) };

//     // Update wallet balance
//     await walletService.updateWallet(wallet.wallet_id, data);
    
//     // planid, wallet, amount, freq+1
//     const filterParams = {
//       plan_id: transaction.plan_id, 
//       destination_wallet_id: transaction.wallet_id,
//       gsc_id: transaction.gsc_id
//     };
    
//     const rollbackAutosave =  await AutoSaveRepository.getAutoSave(filterParams);
//     if (rollbackAutosave){
//       const total_collect = rollbackAutosave.total_collect - transaction.amount;
//       const remaining_frequency = parseInt(rollbackAutosave.remaining_frequency) + 1;
//       const updateData = {
//         total_collect,
//         remaining_frequency
//       }
//       await AutoSaveRepository.updateAutoSave(transaction.plan_id,updateData)
//     }
//     // Create a reverse transaction
//     const oppositeDrCr = transaction.dr_cr === 'DR' ? 'CR' : 'DR';
//     const response = await transactionService.createTransactionForRev(transaction.wallet_id, 
//                                                                     transaction.gsc_id,
//                                                                     transaction.amount,
//                                                                     oppositeDrCr,
//                                                                     transaction.trade_id);
//     return response.message;
//   }

//   return 'Unknown transaction type';
// };


const getAutoSavePlanModeById = async(id) => {
  try {

    let value = await AutoSaveRepository.getAutoSavePlanModeById(id);
    return value

  } catch (error) {
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

const getAutoSaveGoalModeByUserId = async(userID) => {
  try {
    let value = await AutoSaveRepository.getAutoSaveGoalModeByUserId(userID);
    return value
  } catch (error) {
    throw new Error(`Error get goal AutoSave : ${error.message}`);
  }
}

const getAutoSavePlanModeByUserId = async(userID) => {
  try {
    let value = await AutoSaveRepository.getAutoSavePlanModeByUserId(userID);
    return value
  } catch (error) {
    throw new Error(`Error get goal AutoSave : ${error.message}`);
  }
}

const getAutoSaveGoalModeById = async(id) => {
  try {

    let value = await AutoSaveRepository.getAutoSaveGoalModeById(id);
    return value

  } catch (error) {
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

const getAutoSaveGoalModeByWalletId = async(id) => {
  try {
    let value = await AutoSaveRepository.getAutoSaveGoalModeByWalletId(id);
    return value
  } catch (error) {
    throw new Error(`Error get goal AutoSave : ${error.message}`);
  }
}

const getAutoSavePlanModeByWalletId = async(id) => {
  try {
    let value = await AutoSaveRepository.getAutoSavePlanModeByWalletId(id);
    return value
  } catch (error) {
    throw new Error(`Error get plan AutoSave : ${error.message}`);
  }
}

module.exports = {
  createAutoSave,
  getAllAutoSaveGoalMode,
  getAllAutoSavePlanMode,
  readAllAutoSave,
  buyAutoSaveMetal,
  revertAutoSave,
  getAutoSavePlanModeById,
  getAutoSaveGoalModeById,
  getAutoSaveGoalModeByWalletId,
  getAutoSavePlanModeByWalletId,
  getAutoSaveGoalModeByUserId,
  getAutoSavePlanModeByUserId,
};