const autoSaveService = require('../services/service');

const createAutoSave = async (req, res) => {
  try {
    let value = await autoSaveService.createAutoSave(req.body);
    res.status(200).json(value)
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error creating AutoSave: ${error.message}`);
  }
};

const getAllAutoSaveGoalMode = async (req, res) => {
  try {
    const { page, pageSize } = req.query;
    let value = await autoSaveService.getAllAutoSaveGoalMode(page, pageSize);
    res.status(200).json({result: true, data: value});
  } catch (error) {
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSavePlanMode = async (req, res) => {
  try {
    const { page, pageSize } = req.query;
    let value = await autoSaveService.getAllAutoSavePlanMode(page, pageSize);
    res.status(200).json({result: true, data: value});
  } catch (error) {
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const readAllAutoSaves = async (req, res) => {
  try {
    let value = await autoSaveService.readAutoSaveData();
    res.status(200).json({result: true, data: value});
  } catch (error) {
    throw Error(`Error reading AutoSave data: ${error.message}`);
  }
};

const buyAutoSaveMetal = async (req, res) => {
  try {
    let value = autoSaveService.buyAutoSaveMetal();
    res.status(200).json(value)
  } catch (error) {
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

const runEtl = async (req, res) => {

}


module.exports = {
  createAutoSave,
  getAllAutoSaveGoalMode,
  getAllAutoSavePlanMode,
  readAllAutoSaves,
  buyAutoSaveMetal,
  runEtl,
};