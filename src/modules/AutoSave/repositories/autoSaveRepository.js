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
      wallets: rows,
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
      wallets: rows,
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



module.exports = {
  createAutoSave,
  getAllGoalAutoSaves,
  getAllPlanAutoSaves,
  getAllAvailablePlanAutoSaves
};