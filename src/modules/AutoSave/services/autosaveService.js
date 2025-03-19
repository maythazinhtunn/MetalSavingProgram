const EReadExcelData = require('./readWriteEtl/readAutoSaveData');
const AutoSaveProcessor = require('./AutoSave');
const AutoSaveType = require('./AutoSaveType');
const AutoSaveRepository = require('../repositories/autoSaveRepository')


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

const buyAutoSaveMetal = (data) => {
  try {

    new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.SAVEMETAL)).process(data);;
    return true;

  } catch (error) {
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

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
  readAutoSaveData,
  buyAutoSaveMetal,
  getAutoSavePlanModeById,
  getAutoSaveGoalModeById,
  getAutoSaveGoalModeByWalletId,
  getAutoSavePlanModeByWalletId,
  getAutoSaveGoalModeByUserId,
  getAutoSavePlanModeByUserId,
};