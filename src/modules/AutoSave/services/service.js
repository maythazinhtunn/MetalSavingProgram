const EReadExcelData = require('./readWriteEtl/readAutoSaveData');
const AutoSaveProcessor = require('./AutoSave');
const AutoSaveType = require('./AutoSaveType');


const createAutoSave = (data) => {
  try {
    
    new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.CREATE)).process(data);;
    
    return true;

  } catch (error) {
    throw new Error(`Error creating AutoSave: ${error.message}`);
  }
};

const getAllAutoSaves = () => {
  try {

    return true;

    
  } catch (error) {
    throw new Error(`Error fetching AutoSaves: ${error.message}`);
  }
};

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

    let i = 0;

    return true;

  } catch (error) {
    throw new Error(`Error buying AutoSave metal: ${error.message}`);
  }
};


module.exports = {
  createAutoSave,
  getAllAutoSaves,
  readAutoSaveData,
  buyAutoSaveMetal
};