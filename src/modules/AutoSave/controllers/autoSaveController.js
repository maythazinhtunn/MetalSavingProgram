const autoSaveService = require('../services/service');

const createAutoSave = async (req, res) => {
  try {
    let value = autoSaveService.createAutoSave({"value": "my value"});
    res.status(200).json(value)
  } catch (error) {
    throw new Error(`Error creating AutoSave: ${error.message}`);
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

module.exports = {
  createAutoSave,
  getAllAutoSaves,
  readAllAutoSaves
};