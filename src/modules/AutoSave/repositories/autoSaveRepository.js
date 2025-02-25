const { AutosaveConfigurationsGoalMode, AutosaveConfigurationsPlanMode } = require('../../../models');
const { Op } = require("sequelize");

const createAutoSave = () => {
  return "createAutoSave" 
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
      End_Date: {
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
      End_Date: {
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
      Plan_ID: id,
    },
    raw: true,
  });

  return autoSaveGoalMode;
};

const getAutoSavePlanModeById = async (id) => { 
  const autoSavePlanMode = await AutosaveConfigurationsPlanMode.findOne({
    where: {
      Plan_ID: id,
    },
    raw: true,
  })
  return autoSavePlanMode;
};

const getAutoSaveGoalModeByWalletId = async (walletid) => {
  const autoSaveGoalMode = await AutosaveConfigurationsGoalMode.findAll({
    where: {
      Source_Wallet_ID: walletid,
    },
    raw: true,
  });
  return autoSaveGoalMode;
}

const getAutoSavePlanModeByWalletId = async (walletid) => {
  const autoSavePlanMode = await AutosaveConfigurationsPlanMode.findAll({
    where: {
      Source_Wallet_ID: walletid,
    },
    raw: true,
  })

  return autoSavePlanMode;
}
module.exports = {
  createAutoSave,
  getAllGoalAutoSaves,
  getAllPlanAutoSaves,
  getAllAvailablePlanAutoSaves,
  getAllAvailableGoalAutoSaves,
  getAutoSaveGoalModeById,
  getAutoSavePlanModeById,
  getAutoSaveGoalModeByWalletId,
  getAutoSavePlanModeByWalletId,
};