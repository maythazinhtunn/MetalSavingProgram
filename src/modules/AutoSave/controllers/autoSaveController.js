const autoSaveService = require('../services/service');

const createAutoSaveGoalMode = async (req, res) => {
  try {
    const data = req.body;
    data.mode = 'goal';
    let value = await autoSaveService.createAutoSave(data);
    res.status(200).json({ result: true, message: "sucessfully create auto save", value});
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error creating AutoSave: ${error.message}`);
  }
};

const createAutoSavePlanMode = async (req, res) => {
  try {
    const data = req.body;
    data.mode = 'plan';
    let value = await autoSaveService.createAutoSave(data);
    res.status(200).json({result: true, message: "Successfully created AutoSave.", value});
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
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSavePlanMode = async (req, res) => {
  try {
    const { page, pageSize } = req.query;
    let value = await autoSaveService.getAllAutoSavePlanMode(page, pageSize);
    res.status(200).json({result: true, data: value});
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const readAllAutoSaves = async (req, res) => {
  try {
    let value = await autoSaveService.readAutoSaveData();
    res.status(200).json({result: true, data: value});
  } catch (error) {
    res.status(500).json({ error: error});
    throw Error(`Error reading AutoSave data: ${error.message}`);
  }
};

const buyAutoSaveMetal = async (req, res) => {
  try {
    let value = autoSaveService.buyAutoSaveMetal();
    res.status(200).json({ result: true, value});
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

const getAutoSaveGoalModeById = async (req, res) => {
  try {
    const id = req.params.id;
    if(!id) throw new Error("Id is required");

    let value = await autoSaveService.getAutoSaveGoalModeById(id);

    res.status(200).json({ result: true, value});
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
}

const getAutoSavePlanModeById = async (req, res) => {
  try {
    const id = req.params.id;
    if(!id) throw new Error("Id is required");

    let value = await autoSaveService.getAutoSavePlanModeById(id);

    res.status(200).json({result: true, value});
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
}
  
const getAllAutoSaveGoalModeByWalletId = async (req, res) => {
  try {
    const walletid = req.params.walletid;
    if(!walletid) throw new Error("Wallet Id is required");

    let value = await autoSaveService.getAutoSaveGoalModeByWalletId(walletid);

    res.status(200).json(value);
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
}

const getAllAutoSavePlanModeByWalletId = async (req, res) => {
  try {
    const walletid = req.params.walletid;
    if(!walletid) throw new Error("Wallet Id is required");

    let value = await autoSaveService.getAutoSavePlanModeByWalletId(walletid);

    res.status(200).json(value);
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
}



module.exports = {
  createAutoSaveGoalMode,
  createAutoSavePlanMode,
  getAllAutoSaveGoalMode,
  getAllAutoSavePlanMode,
  readAllAutoSaves,
  buyAutoSaveMetal,
  getAutoSavePlanModeById,
  getAutoSaveGoalModeById,
  getAllAutoSaveGoalModeByWalletId,
  getAllAutoSavePlanModeByWalletId
};