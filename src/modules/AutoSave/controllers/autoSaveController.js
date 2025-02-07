const autoSaveService = require('../services/service');

const createAutoSave = async (req, res) => {
  try {
    let value = autoSaveService.createAutoSave(req.body);
    res.status(200).json(value)
  } catch (error) {
    res.status(500).json({ error: error});
    // throw new Error(`Error creating AutoSave: ${error.message}`);
  }
};

const getAllAutoSaves = async (req, res) => {
  try {
    let value = autoSaveService.getAllAutoSaves();
    res.status(200).json({result: true, data: value});
  } catch (error) {
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

const readAllAutoSaves = async (req, res) => {
  try {
    let value = autoSaveService.readAutoSaveData();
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


module.exports = {
  createAutoSave,
  getAllAutoSaves,
  readAllAutoSaves,
  buyAutoSaveMetal
};