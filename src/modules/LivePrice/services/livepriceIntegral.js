require('dotenv').config();
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const LIVE_PRICE_URL = process.env.LIVE_PRICE_URL; // e.g. "wss://someurl.com/price-stream?symbol=ticks:"

const totalSymbols = ['USD/SGD', 'USD/MYR', 'XAU/USD', 'XAG/USD', 'XPT/USD'];

// Format datetime
function getFormattedDateTime() {
  return new Date().toISOString().replace('T', ' ').substring(0, 23);
}

// Save or update a single pair in the JSON file
function saveOrUpdatePair(pair, priceObject) {
  const filePath = path.join(__dirname, 'live_price_integral.json');
  let existingData = {};

  // Load existing data
  if (fs.existsSync(filePath)) {
    try {
      existingData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      console.error(`[ERROR reading existing JSON]`, err.message);
    }
  }

  // Update or insert
  existingData[pair] = priceObject;

  // Write back to file
  fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2), 'utf8');
  console.log(`✅ Saved/Updated price for ${pair} in ${filePath}`);
}

// Connect to WebSocket for a symbol
function connectWebSocket(pair) {
  const encodedPair = encodeURIComponent(pair);
  const url = `${LIVE_PRICE_URL}${encodedPair}`;
  console.log(`Connecting to: ${url}`);

  const ws = new WebSocket(url);

  ws.on('open', () => {
    console.log(`[OPEN] Connected to ${pair}`);
  });

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());
      const values = Array.isArray(message.values) ? message.values : [];
      if (values.length === 0) return;

      const latestValue = values[values.length - 1];

      const priceObject = {
        date_time: getFormattedDateTime(),
        bid_price: latestValue.bid_price || 0,
        bid_volume: latestValue.bid_volume || 0,
        ask_price: latestValue.ask_price || 0,
        ask_volume: latestValue.ask_volume || 0,
      };

      saveOrUpdatePair(pair, priceObject);
      ws.close(); // Optionally close after saving

    } catch (err) {
      console.error(`[ERROR parsing message - ${pair}]`, err.message);
    }
  });

  ws.on('close', () => {
    console.log(`[CLOSE] Connection closed for ${pair}`);
  });

  ws.on('error', (error) => {
    console.error(`[ERROR - ${pair}]`, error.message);
  });
}

// 🔁 Connect to all symbols or just one for test
// totalSymbols.forEach(connectWebSocket);

// Or just test one pair
connectWebSocket('USD/SGD');

module.exports = {
  connectWebSocket
}