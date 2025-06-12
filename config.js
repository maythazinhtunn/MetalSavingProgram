require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_DEVELOPMENT_USER,
    password: process.env.DB_DEVELOPMENT_PASSWORD,
    database: process.env.DB_DEVELOPMENT_NAME,
    host: process.env.DB_DEVELOPMENT_HOST,
    dialect: 'postgres',
    logging: false,  // Optional: Disable logging
    // Connection pool settings - Increased for better performance
    pool: {
      max: 50,          // Increased from 20 to 50 - Maximum number of connections in pool
      min: 5,           // Increased from 0 to 5 - Minimum number of connections in pool
      acquire: 90000,   // Increased from 60000 to 90000ms - Maximum time to acquire connection
      idle: 30000,      // Increased from 10000 to 30000ms - Maximum time connection can be idle
      evict: 5000,      // Increased from 1000 to 5000ms - Time interval to run eviction
      handleDisconnects: true
    },
    // Connection timeout settings
    dialectOptions: {
      connectTimeout: 60000,    // Connection timeout in ms
      acquireConnectionTimeout: 60000,
      timeout: 60000,
      // Uncomment if using SSL
      // ssl: {
      //   require: true,
      //   rejectUnauthorized: false
      // }
    },
    // Retry logic
    retry: {
      match: [
        /ConnectionError/,
        /ConnectionRefusedError/,
        /ConnectionTimedOutError/,
        /TimeoutError/,
        /SequelizeConnectionError/,
        /SequelizeConnectionRefusedError/,
        /SequelizeHostNotFoundError/,
        /SequelizeHostNotReachableError/,
        /SequelizeInvalidConnectionError/,
        /SequelizeConnectionTimedOutError/
      ],
      max: 5
    }
  },
  test: {
    username: process.env.DB_TEST_USER,
    password: process.env.DB_TEST_PASSWORD,
    database: process.env.DB_TEST_NAME,
    host: process.env.DB_TEST_HOST,
    dialect: 'postgres',
    logging: false,  // Optional: Disable logging
    // Connection pool settings - Increased for better test performance
    pool: {
      max: 25,          // Increased from 10 to 25 - Better for parallel test execution
      min: 2,           // Increased from 0 to 2 - Keep minimum connections ready
      acquire: 60000,   // Increased from 30000 to 60000ms
      idle: 20000,      // Increased from 10000 to 20000ms
      evict: 3000,      // Increased from 1000 to 3000ms
      handleDisconnects: true
    },
    // Connection timeout settings
    dialectOptions: {
      connectTimeout: 30000,
      acquireConnectionTimeout: 30000,
      timeout: 30000
    },
    // Retry logic
    retry: {
      match: [
        /ConnectionError/,
        /ConnectionRefusedError/,
        /ConnectionTimedOutError/,
        /TimeoutError/,
        /SequelizeConnectionError/,
        /SequelizeConnectionRefusedError/,
        /SequelizeHostNotFoundError/,
        /SequelizeHostNotReachableError/,
        /SequelizeInvalidConnectionError/,
        /SequelizeConnectionTimedOutError/
      ],
      max: 3
    }
  },
  production: {
    username: process.env.DB_PRODUCTION_USER,
    password: process.env.DB_PRODUCTION_PASSWORD,
    database: process.env.DB_PRODUCTION_NAME,
    host: process.env.DB_PRODUCTION_HOST,
    dialect: 'postgres',
    logging: false,  // Optional: Disable logging
    // Connection pool settings - Significantly increased for production scale
    pool: {
      max: 100,         // Increased from 30 to 100 - Much higher max for production load
      min: 10,          // Increased from 5 to 10 - More minimum connections for immediate availability
      acquire: 120000,  // Increased from 60000 to 120000ms - More time for high-load scenarios
      idle: 60000,      // Increased from 10000 to 60000ms - Longer idle time to reduce connection churn
      evict: 10000,     // Increased from 1000 to 10000ms - Less frequent eviction for stability
      handleDisconnects: true
    },
    // Connection timeout settings
    dialectOptions: {
      connectTimeout: 60000,
      acquireConnectionTimeout: 60000,
      timeout: 60000,
      // Enable SSL for production if needed
      // ssl: {
      //   require: true,
      //   rejectUnauthorized: false,
      //   ca: fs.readFileSync('path/to/ca-certificate.crt').toString()
      // }
    },
    // Retry logic
    retry: {
      match: [
        /ConnectionError/,
        /ConnectionRefusedError/,
        /ConnectionTimedOutError/,
        /TimeoutError/,
        /SequelizeConnectionError/,
        /SequelizeConnectionRefusedError/,
        /SequelizeHostNotFoundError/,
        /SequelizeHostNotReachableError/,
        /SequelizeInvalidConnectionError/,
        /SequelizeConnectionTimedOutError/
      ],
      max: 5
    }
  }
};
