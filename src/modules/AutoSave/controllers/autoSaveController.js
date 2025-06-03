const autoSaveService = require('../services/autosaveService');
const logger = require('../../../utils/logger');

const createAutoSaveGoalMode = async (req, res) => {
  try {
    const data = req.body;
    data.mode = 'goal';
    let value = await autoSaveService.createAutoSave(data);
    if (!value) {
      logger.error('Failed to create AutoSave Goal Mode');
      return res.status(400).json({ result: false, message: "Failed to create AutoSave Goal Mode." });
    }
    logger.info('Successfully created AutoSave Goal Mode', { userId: data.gsc_id });
    res.status(200).json({ result: true, message: "Successfully created AutoSave Goal Mode." });

  } catch (error) {
    logger.error('Error creating AutoSave Goal Mode', { error: error.message, stack: error.stack });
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
      logger.error('Failed to create AutoSave Plan Mode');
      return res.status(400).json({ result: false, message: "Failed to create AutoSave Plan Mode." });
    }

    logger.info('Successfully created AutoSave Plan Mode', { userId: data.gsc_id });
    res.status(200).json({ result: true, message: "Successfully created AutoSave Plan Mode." });

  } catch (error) {
    logger.error('Error creating AutoSave Plan Mode', { error: error.message, stack: error.stack });
    res.status(500).json({
      result: false,
      message: "Error creating AutoSave Plan Mode",
      error: error.message
    });
  }
};

const getAllAutoSave = async (req, res) => {
  try {
    const userid = req.params.userid;
    if(!userid) {
      logger.error('User ID is required for getAllAutoSave');
      throw new Error("User ID is required");
    }

    let autosave_goal = await autoSaveService.getAutoSaveGoalModeByUserId(userid);
    let autosave_plan = await autoSaveService.getAutoSavePlanModeByUserId(userid);
    logger.info('Successfully retrieved all AutoSave data', { userId: userid });
    res.status(200).json({
      autosave_goal: autosave_goal, 
      autosave_plan: autosave_plan
    });
  } catch (error) {
    logger.error('Error in getAllAutoSave', { error: error.message, userId: req.params.userid });
    res.status(500).json({ error: error});
    throw new Error(`Error getting AutoSave data: ${error.message}`);
  }
};

const getAllAutoSaveGoalMode = async (req, res) => {
  try {
    const { page, pageSize } = req.query;
    let value = await autoSaveService.getAllAutoSaveGoalMode(page, pageSize);
    logger.info('Successfully retrieved all AutoSave Goal Mode data', { page, pageSize });
    res.status(200).json({result: true, data: value});
  } catch (error) {
    logger.error('Error fetching all AutoSave Goal Mode', { error: error.message, stack: error.stack });
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSavePlanMode = async (req, res) => {
  try {
    const { page, pageSize } = req.query;
    let value = await autoSaveService.getAllAutoSavePlanMode(page, pageSize);
    logger.info('Successfully retrieved all AutoSave Plan Mode data', { page, pageSize });
    res.status(200).json({result: true, data: value});
  } catch (error) {
    logger.error('Error fetching all AutoSave Plan Mode', { error: error.message, stack: error.stack });
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSaveGoalModeByUserID = async (req, res) => {
  try {
    const userid = req.params.userid;
    if(!userid) {
      logger.error('User ID is required for getAllAutoSaveGoalModeByUserID');
      throw new Error("User ID is required");
    }

    let autosave_goal = await autoSaveService.getAutoSaveGoalModeByUserId(userid);
    logger.info('Successfully retrieved AutoSave Goal Mode by user ID', { userId: userid });
    res.status(200).json({result: true, data: autosave_goal});
  } catch (error) {
    logger.error('Error fetching AutoSave Goal Mode by user ID', { error: error.message, userId: req.params.userid });
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const getAllAutoSavePlanModeByUserID = async (req, res) => {
  try {
    const userid = req.params.userid;
    if(!userid) {
      logger.error('User ID is required for getAllAutoSavePlanModeByUserID');
      throw new Error("User ID is required");
    }
    
    let autosave_plan = await autoSaveService.getAutoSavePlanModeByUserId(userid);
    logger.info('Successfully retrieved AutoSave Plan Mode by user ID', { userId: userid });
    res.status(200).json({result: true, data: autosave_plan});
  } catch (error) {
    logger.error('Error fetching AutoSave Plan Mode by user ID', { error: error.message, userId: req.params.userid });
    res.status(500).json({ error: error});
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const readAllAutoSaves = async (req, res) => {
  try {
    let value = await autoSaveService.readAllAutoSave();
    logger.info('Successfully read all AutoSave data');
    res.status(200).json({result: true, data: value});
  } catch (error) {
    logger.error('Error reading all AutoSave data', { error: error.message, stack: error.stack });
    res.status(500).json({ error: error});
    throw Error(`Error reading AutoSave data: ${error.message}`);
  }
};

const revertAutoSave = async (req, res) => {
  try {
    const transactions = req.body.transactions;

    if (!Array.isArray(transactions) || transactions.length === 0) {
      logger.error('Invalid transactions list provided for revert');
      return res.status(400).json({ error: 'Invalid transactions list' });
    }

    const result = await autoSaveService.revertAutoSave(transactions);
    logger.info('Successfully reverted AutoSave transactions', { transactionCount: transactions.length });
    res.status(200).json({ success: true, data: result });

  } catch (error) {
    logger.error('Error reverting AutoSave transactions', { error: error.message, stack: error.stack });
    res.status(500).json({ error: error.message });
  }
};

const buyAutoSaveMetal = async (req, res) => {
  try {
    let value = autoSaveService.buyAutoSaveMetal();
    logger.info('Successfully bought AutoSave metal');
    res.status(200).json({ result: true, value});
  } catch (error) {
    logger.error('Error buying AutoSave metal', { error: error.message, stack: error.stack });
    res.status(500).json({ error: error});
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};

const getAutoSaveGoalModeById = async (req, res) => {
  try {
    const id = req.params.id;
    if(!id) {
      logger.error('ID is required for getAutoSaveGoalModeById');
      throw new Error("Id is required");
    }

    let value = await autoSaveService.getAutoSaveGoalModeById(id);
    logger.info('Successfully retrieved AutoSave Goal Mode by ID', { id });
    res.status(200).json({ result: true, data : value});
  } catch (error) {
    logger.error('Error getting AutoSave Goal Mode by ID', { error: error.message, id: req.params.id });
    res.status(500).json({ error: error});
    throw new Error(`Error getting AutoSave Goal Mode: ${error.message}`);
  }
};

const getAutoSavePlanModeById = async (req, res) => {
  try {
    const id = req.params.id;
    if(!id) {
      logger.error('ID is required for getAutoSavePlanModeById');
      throw new Error("Id is required");
    }

    let value = await autoSaveService.getAutoSavePlanModeById(id);
    logger.info('Successfully retrieved AutoSave Plan Mode by ID', { id });
    res.status(200).json({result: true, data : value});
  } catch (error) {
    logger.error('Error getting AutoSave Plan Mode by ID', { error: error.message, id: req.params.id });
    res.status(500).json({ error: error});
    throw new Error(`Error getting AutoSave Plan Mode: ${error.message}`);
  }
};
  
const getAllAutoSaveGoalModeByWalletId = async (req, res) => {
  try {
    const walletid = req.params.walletid;
    if(!walletid) {
      logger.error('Wallet ID is required for getAllAutoSaveGoalModeByWalletId');
      throw new Error("Wallet Id is required");
    }

    let value = await autoSaveService.getAutoSaveGoalModeByWalletId(walletid);
    logger.info('Successfully retrieved AutoSave Goal Mode by wallet ID', { walletId: walletid });
    res.status(200).json(value);
  } catch (error) {
    logger.error('Error getting AutoSave Goal Mode by wallet ID', { error: error.message, walletId: req.params.walletid });
    res.status(500).json({ error: error});
    throw new Error(`Error getting AutoSave Goal Mode: ${error.message}`);
  }
};

const getAllAutoSavePlanModeByWalletId = async (req, res) => {
  try {
    const walletid = req.params.walletid;
    if(!walletid) {
      logger.error('Wallet ID is required for getAllAutoSavePlanModeByWalletId');
      throw new Error("Wallet Id is required");
    }

    let value = await autoSaveService.getAutoSavePlanModeByWalletId(walletid);
    logger.info('Successfully retrieved AutoSave Plan Mode by wallet ID', { walletId: walletid });
    res.status(200).json(value);
  } catch (error) {
    logger.error('Error getting AutoSave Plan Mode by wallet ID', { error: error.message, walletId: req.params.walletid });
    res.status(500).json({ error: error});
    throw new Error(`Error getting AutoSave Plan Mode: ${error.message}`);
  }
};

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