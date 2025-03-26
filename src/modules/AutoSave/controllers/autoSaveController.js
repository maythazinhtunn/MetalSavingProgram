const autoSaveService = require('../services/autosaveService');

const createAutoSaveGoalMode = async (req, res) => {
  try {
    const data = req.body;
    data.mode = 'goal';
    let value = await autoSaveService.createAutoSave(data);
    if (!value) {
      return res.status(400).json({ result: false, message: "Failed to create AutoSave Goal Mode." });
    }
    res.status(200).json({ result: true, message: "Successfully created AutoSave Goal Mode." });

  } catch (error) {
    console.error("Controller Error:", error.message);
    res.status(500).json({
      result: false,
      message: "Error creating AutoSave Goal Mode",
      error: error.message
    });
  }
};

const createAutoSavePlanMode = async (req, res) => {
  try {
    const data = req.body;
    data.mode = 'plan';

    let value = await autoSaveService.createAutoSave(data);
    if (!value) {
      return res.status(400).json({ result: false, message: "Failed to create AutoSave Plan Mode." });
    }

    res.status(200).json({ result: true, message: "Successfully created AutoSave Plan Mode." });

  } catch (error) {
    console.error("Controller Error:", error.message);
    res.status(500).json({
      result: false,
      message: "Error creating AutoSave Plan Mode",
      error: error.message
    });
  }
};

const getAllAutoSave= async (req, res) => {
  try {
    const userid = req.params.userid;
    if(!userid) throw new Error("User ID is required");

    let autosave_goal = await autoSaveService.getAutoSaveGoalModeByUserId(userid);
    let autosave_plan = await autoSaveService.getAutoSavePlanModeByUserId(userid);
    res.status(200).json({
      autosave_goal: autosave_goal, 
      autosave_plan: autosave_plan
    });
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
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

const getAllAutoSaveGoalModeByUserID = async (req, res) => {
  try {
    const userid = req.params.userid;
    if(!userid) throw new Error("User ID is required");

    let autosave_goal = await autoSaveService.getAutoSaveGoalModeByUserId(userid);
    res.status(200).json({result: true, data: autosave_goal});
  } catch (error) {
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSavePlanModeByUserID = async (req, res) => {
  try {
    const userid = req.params.userid;
    if(!userid) throw new Error("User ID is required");
    
    let autosave_plan = await autoSaveService.getAutoSavePlanModeByUserId(userid);
    res.status(200).json({result: true, data: autosave_plan});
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

const revertAutoSave = async (req, res) => {
try {
    const transactions = req.body.transactions;

    if (!Array.isArray(transactions) || transactions.length === 0) {
      return res.status(400).json({ error: 'Invalid transactions list' });
    }

    const result = await autoSaveService.revertAutoSave(transactions);
    res.status(200).json({ success: true, data: result });

  } catch (error) {
    console.error(`Error reverting autosave transactions: ${error.message}`);
    res.status(500).json({ error: error.message });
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

    res.status(200).json({ result: true, data : value});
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

    res.status(200).json({result: true, data : value});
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
  revertAutoSave,
  getAutoSavePlanModeById,
  getAutoSaveGoalModeById,
  getAllAutoSaveGoalModeByWalletId,
  getAllAutoSavePlanModeByWalletId,
  getAllAutoSave,
  getAllAutoSaveGoalModeByUserID,
  getAllAutoSavePlanModeByUserID
};