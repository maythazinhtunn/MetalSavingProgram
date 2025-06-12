'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../../config.js')[env];
const db = {};

// Initialize Sequelize instance with UTC timezone
let sequelize = new Sequelize(config.database, config.username, config.password, {
  ...config,
  timezone: '+00:00', // Tells Sequelize to treat all dates as UTC
});
// Test the connection and retry on failure
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);
    console.log('⏳ Retrying connection in 5 seconds...');
    setTimeout(testConnection, 5000);
  }
}

// Run the test connection
testConnection();

// Dynamically load all model files
fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

// Run model associations if defined
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

// Sync database only in development if FORCE_SYNC is true
if (env === 'development' && process.env.FORCE_SYNC === 'true') {
  sequelize.sync({ alter: true })
    .then(() => {
      console.log('✅ Database schema updated successfully!');
    })
    .catch((err) => {
      console.error('❌ Error updating database schema:', err);
    });
} else if (env === 'development') {
  console.log('ℹ️  Skipping database sync. Set FORCE_SYNC=true in .env to enable schema synchronization.');
}

// Graceful shutdown handlers
const gracefulShutdown = async (signal) => {
  console.log(`🔄 Received ${signal}. Closing database connection...`);
  try {
    await sequelize.close();
    console.log('✅ Database connections closed.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error closing database connection:', err);
    process.exit(1);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

module.exports = db;
