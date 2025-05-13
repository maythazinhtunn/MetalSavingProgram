// utils.js
const Decimal = require('decimal.js');
require('dotenv').config(); // Load .env variables

// Read units from .env and split into arrays
const currencyUnits = process.env.CURRENCY_UNITS?.split(',') || [];
const metalUnits = process.env.METAL_UNITS?.split(',') || [];

function processBalance(unit, balance) {
  // Step 1: Limit to 12 decimal places for internal calculations
  let calc = new Decimal(balance).toDecimalPlaces(12, Decimal.ROUND_HALF_UP);

  // Step 2: Final rounding rules
  if (currencyUnits.includes(unit)) {
    return calc.toFixed(2, Decimal.ROUND_HALF_UP); // Currency → 2 decimals
  } else if (metalUnits.includes(unit)) {
    return calc.toFixed(5, Decimal.ROUND_HALF_UP); // Metal → 5 decimals
  }

  // Optional fallback for other units
  return calc.toFixed(5, Decimal.ROUND_HALF_UP);
}

module.exports = {
  processBalance
};
