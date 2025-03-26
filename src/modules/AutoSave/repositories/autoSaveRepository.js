const { AutosaveConfigurationsGoalMode, AutosaveConfigurationsPlanMode } = require('../../../models');
const { Op } = require("sequelize");
const { update } = require('../../Transactions/repositories/transactionRepository');

const createAutoSave = () => {
  return "createAutoSave" 
};

const updatePlanAutoSave = () => {
  return "createAutoSave" 
};

const updateTotalCollectFreq = async (planId, newRemainingFrequency, newTotalCollect, newStatus) => {
  try {
    // Check if the planId starts with "PLAN" or "GOAL" and select the appropriate table
    const model = planId.startsWith("PLAN") ? AutosaveConfigurationsPlanMode : AutosaveConfigurationsGoalMode;

    // Update the corresponding record based on planId
    await model.update(
      { 
        remaining_frequency: newRemainingFrequency,
        total_collect: newTotalCollect,
        status: newStatus,
        updated_at: new Date()
      },
      { 
        where: { plan_id: planId } 
      }
    );

  } catch (error) {
    console.error('Error updating record:', error);
  }
};

const updateAutoSave = async (planId, updateData) => {
  try {
    // Check if the planId starts with "PLAN" or "GOAL" and select the appropriate table
    const model = planId.startsWith("PLAN") ? AutosaveConfigurationsPlanMode : AutosaveConfigurationsGoalMode;

    // Add updated_at field to the update data
    updateData.updated_at = new Date();

    // Update the corresponding record based on planId with dynamic data
    await model.update(
      updateData,
      { 
        where: { plan_id: planId } 
      }
    );

  } catch (error) {
    console.error('Error updating record:', error);
  }
};

const getAutoSave = async (filterParams) => {
  try {
    // Dynamically choose the table based on the filter params (for example, planId)
    const model = filterParams.plan_id && filterParams.plan_id.startsWith("PLAN") 
                  ? AutosaveConfigurationsPlanMode 
                  : AutosaveConfigurationsGoalMode;
    
    // Dynamically build the WHERE condition based on filterParams
    const whereCondition = { where: filterParams };

    // Fetch the single record matching the filter
    const result = await model.findOne(whereCondition);
    
    if (!result) {
      throw new Error('No autosave record found matching the filters.');
    }

    return result;

  } catch (error) {
    console.error('Error fetching autosave record:', error);
    throw new Error(`Error fetching autosave record: ${error.message}`);
  }
};


const getAllGoalAutoSaves = async(page = 1, pageSize = 10) => {
  if (page < 1 || pageSize < 1) {
    throw new Error('Page and pageSize must be positive integers.');
  }

  const offset = (page - 1) * pageSize;
  const limit = pageSize;

  const { count, rows } = await AutosaveConfigurationsGoalMode.findAndCountAll({
      limit,
      offset,
  });

  return {
      totalWallets: count,
      totalPages: Math.ceil(count / pageSize),
      currentPage: page,
      pageSize,
      data: rows,
  };
}

const getAllPlanAutoSaves = async(page = 1, pageSize = 10) => {
  if (page < 1 || pageSize < 1) {
    throw new Error('Page and pageSize must be positive integers.');
  }

  const offset = (page - 1) * pageSize;
  const limit = pageSize;

  const { count, rows } = await AutosaveConfigurationsPlanMode.findAndCountAll({
      limit,
      offset,
  });

  return {
      totalWallets: count,
      totalPages: Math.ceil(count / pageSize),
      currentPage: page,
      pageSize,
      data: rows,
  };
};

const getAllAvailablePlanAutoSaves = async () => {
  const planAutoSaves = await AutosaveConfigurationsPlanMode.findAll({
    where : {
      end_date: {
        [Op.gt] : new Date(),
      }
    },
    raw: true
  });

  return planAutoSaves;
};

const getAllAvailableGoalAutoSaves = async () => {
  const planAutoSaves = await AutosaveConfigurationsGoalMode.findAll({
    where : {
      end_date: {
        [Op.gt] : new Date(),
      }
    },
    raw: true
  });

  return planAutoSaves;
};

const getAutoSaveGoalModeById = async (id) => { 
  const autoSaveGoalMode = await AutosaveConfigurationsGoalMode.findOne({
    where: {
      plan_id: id,
    },
    raw: true,
  });

  return autoSaveGoalMode;
};

const getAutoSaveGoalModeByUserId = async (userID) => {
  const autoSaveGoalMode = await AutosaveConfigurationsGoalMode.findAll({
    where: {
      gsc_id: userID,
    },
    raw: true,
  });
  return autoSaveGoalMode;
}


const getAutoSavePlanModeByUserId = async (userID) => {
  const autoSavePlanMode = await AutosaveConfigurationsPlanMode.findAll({
    where: {
      gsc_id: userID,
    },
    raw: true,
  });
  return autoSavePlanMode;
}
const getAutoSavePlanModeById = async (id) => { 
  const autoSavePlanMode = await AutosaveConfigurationsPlanMode.findOne({
    where: {
      plan_id: id,
    },
    raw: true,
  })
  return autoSavePlanMode;
};

const getAutoSaveGoalModeByWalletId = async (walletid) => {
  const autoSaveGoalMode = await AutosaveConfigurationsGoalMode.findAll({
    where: {
      source_wallet_id: walletid,
    },
    raw: true,
  });
  return autoSaveGoalMode;
}

const getAutoSavePlanModeByWalletId = async (walletid) => {
  const autoSavePlanMode = await AutosaveConfigurationsPlanMode.findAll({
    where: {
      source_wallet_id: walletid,
    },
    raw: true,
  })

  return autoSavePlanMode;
}
module.exports = {
  createAutoSave,
  getAutoSave,
  getAllGoalAutoSaves,
  getAllPlanAutoSaves,
  getAllAvailablePlanAutoSaves,
  getAllAvailableGoalAutoSaves,
  getAutoSaveGoalModeById,
  getAutoSavePlanModeById,
  getAutoSaveGoalModeByWalletId,
  getAutoSavePlanModeByWalletId,
  updateTotalCollectFreq,
  updateAutoSave,
  getAutoSaveGoalModeByUserId,
  getAutoSavePlanModeByUserId,
};