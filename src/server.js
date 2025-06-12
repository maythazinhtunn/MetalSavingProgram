const app = require('./app');
const DatabaseUtils = require('./utils/database');
const PORT = process.env.PORT || 5000;

// Start database monitoring if in development or if monitoring is explicitly enabled
if (process.env.NODE_ENV === 'development' || process.env.DB_MONITORING === 'true') {
  DatabaseUtils.startMonitoring(30000); // Monitor every 30 seconds
}

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown handling
const gracefulShutdown = async (signal) => {
  console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);
  
  // Close HTTP server
  server.close(async () => {
    console.log('🔄 HTTP server closed.');
    
    try {
      // Close database connections
      await DatabaseUtils.gracefulShutdown();
      console.log('✅ Graceful shutdown completed.');
      process.exit(0);
    } catch (error) {
      console.error('❌ Error during graceful shutdown:', error);
      process.exit(1);
    }
  });

  // Force exit after 10 seconds if graceful shutdown doesn't complete
  setTimeout(() => {
    console.error('⚠️  Forcing shutdown after timeout');
    process.exit(1);
  }, 10000);
};

// Listen for termination signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  // Close server gracefully
  gracefulShutdown('unhandledRejection');
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  // Close server gracefully
  gracefulShutdown('uncaughtException');
});


// const { Client } = require('pg');
// const fs = require('fs');
// const path = require('path');


// const conn = new Client({
//     host: "gbnxdatabase.postgres.database.azure.com",
//     user: "gbnx_autosave",
//     password: "autosave_postgres_27012025",
//     database: "postgres",
//     port: 5432,
//     ssl: {
//         ca: fs.readFileSync(path.join(__dirname, '..', '/ssl/microsoftrsa2017.pem')) // Correct SSL cert path
//     }
// });

// conn.connect()
//     .then(() => console.log("Connected successfully!"))
//     .catch(err => console.error("Connection failed:", err));