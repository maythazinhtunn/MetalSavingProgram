// services/tradeIdService.js

const path = require('path');
const fs = require('fs');

// Helper function to read trade IDs from the file
async function getTradeIdsFromFile() {
  const filePath = path.join(__dirname, 'tradeids.json');
  if (!fs.existsSync(filePath)) {
    throw new Error('tradeids.json file does not exist.');
  }

  const fileContent = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContent);
}

// Helper function to save trade IDs to the file
async function saveTradeIdsToFile(data) {
  const filePath = path.join(__dirname, 'tradeids.json');
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// Generate new trade ID for specific types (AUT, WTW, STR)
async function generateTradeId(type) {
  const tradeIdData = await getTradeIdsFromFile();
  const currentTradeId = tradeIdData[type];

  if (!currentTradeId) {
    throw new Error(`Trade ID not found for type: ${type}`);
  }

  const match = currentTradeId.match(/(AUT|WTW|STR|REV)_\d{2}_(\d+)/);
  if (!match) {
    throw new Error(`Invalid Trade_ID format in ${type} tradeids.json`);
  }

  const sequenceNumber = parseInt(match[2], 10) + 1;
  const year = new Date().getFullYear().toString().slice(-2); // Get last 2 digits of the year
  const formattedSequence = sequenceNumber.toString().padStart(7, '0');

  return `${type}_${year}_${formattedSequence}`;
}

// Update trade ID for specific types (AUT, WTW, STR) and save back to file
async function updateTradeID(type = "AUT") {
  const tradeIdData = await getTradeIdsFromFile();

  let currentTradeId = tradeIdData[type];
  if (!currentTradeId) {
    throw new Error(`Trade ID not found for type: ${type}`);
  }

  const match = currentTradeId.match(/(AUT|WTW|STR|REV)_\d{2}_(\d+)/);
  if (!match) {
    throw new Error(`Invalid Trade_ID format in tradeids.json`);
  }

  const sequenceNumber = parseInt(match[2], 10) + 1;
  const year = new Date().getFullYear().toString().slice(-2); // Get last 2 digits of the year
  const formattedSequence = sequenceNumber.toString().padStart(10, '0');

  const newTradeId = `${type}_${year}_${formattedSequence}`;

  // Update the trade ID in the data object
  tradeIdData[type] = newTradeId;

  // Save updated trade ID data to the file
  await saveTradeIdsToFile(tradeIdData);

  return newTradeId;
}

// Fetch trade ID for a specific type (AUT, WTW, STR)
async function getTradeID(type = "AUT") {
  const tradeIdData = await getTradeIdsFromFile();
  return tradeIdData[type];
}

module.exports = {
  generateTradeId,
  updateTradeID,
  getTradeID
};
