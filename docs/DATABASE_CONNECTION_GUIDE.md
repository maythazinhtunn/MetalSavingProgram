# Database Connection Timeout Resolution Guide

This guide explains how to handle and prevent connection timeouts in your Sequelize-based Node.js application.

## 🔧 Changes Made

### 1. Enhanced Configuration (`config.js`)
The database configuration now includes:

- **Connection Pool Settings**: Proper pool management to prevent connection exhaustion
- **Timeout Configurations**: Connection, acquire, and idle timeouts
- **Retry Logic**: Automatic retry for connection-related errors
- **Environment-specific Settings**: Different settings for development, test, and production

#### Key Configuration Options:
```javascript
pool: {
  max: 20,          // Maximum connections in pool
  min: 0,           // Minimum connections maintained
  acquire: 60000,   // Max time to acquire connection (60s)
  idle: 10000,      // Max idle time before closing (10s)
  evict: 1000,      // Eviction check interval (1s)
  handleDisconnects: true
}
```

### 2. Improved Models Initialization (`src/models/index.js`)
- Uses the complete configuration object instead of individual parameters
- Added connection testing and retry logic
- Conditional database sync (only in development with `FORCE_SYNC=true`)
- Graceful shutdown handling
- Better error handling and logging

### 3. Database Utilities (`src/utils/database.js`)
A comprehensive utility class providing:

- **Health Checks**: `DatabaseUtils.isHealthy()`
- **Pool Monitoring**: `DatabaseUtils.getPoolStatus()`
- **Retry Logic**: `DatabaseUtils.executeWithRetry()`
- **Connection Monitoring**: `DatabaseUtils.startMonitoring()`
- **Graceful Shutdown**: `DatabaseUtils.gracefulShutdown()`

### 4. Enhanced Server Setup (`src/server.js`)
- Integrated database monitoring
- Graceful shutdown handling for both HTTP server and database connections
- Proper error handling for unhandled rejections and exceptions

## 🚀 Usage Examples

### Basic Usage with Retry Logic
```javascript
const DatabaseUtils = require('../utils/database');

// Wrap any database operation with retry logic
const result = await DatabaseUtils.executeWithRetry(async () => {
  return await SomeModel.findAll();
}, 3, 1000); // 3 retries, starting with 1 second delay
```

### Health Check Endpoint
```javascript
app.get('/health/database', async (req, res) => {
  const isHealthy = await DatabaseUtils.isHealthy();
  const poolStatus = DatabaseUtils.getPoolStatus();
  
  res.status(isHealthy ? 200 : 503).json({
    healthy: isHealthy,
    pool: poolStatus,
    timestamp: new Date().toISOString()
  });
});
```

### Service Layer Implementation
See `src/examples/walletServiceWithRetry.js` for detailed examples of how to integrate retry logic into your services.

## 📋 Environment Variables

Add these to your `.env` file:

```env
# Database connection settings
DB_DEVELOPMENT_USER=your_username
DB_DEVELOPMENT_PASSWORD=your_password
DB_DEVELOPMENT_NAME=your_database
DB_DEVELOPMENT_HOST=localhost

# Optional: Enable database monitoring
DB_MONITORING=true

# Optional: Enable debug logging
DB_DEBUG=true

# Optional: Force database sync in development
FORCE_SYNC=true
```

## 🔍 Monitoring and Debugging

### Connection Pool Monitoring
The application automatically monitors the connection pool and logs warnings when:
- Pool utilization exceeds 80%
- Connection health checks fail
- Connection errors occur

### Debugging Connection Issues
1. **Enable Debug Logging**:
   ```env
   DB_DEBUG=true
   ```

2. **Check Pool Status**:
   ```javascript
   const status = DatabaseUtils.getPoolStatus();
   console.log('Pool Status:', status);
   ```

3. **Manual Health Check**:
   ```javascript
   const isHealthy = await DatabaseUtils.isHealthy();
   console.log('Database Healthy:', isHealthy);
   ```

## ⚠️ Common Connection Timeout Causes & Solutions

### 1. Connection Pool Exhaustion
**Cause**: Too many connections opened without proper cleanup
**Solution**: 
- Use connection pooling (already configured)
- Ensure proper connection cleanup in your code
- Monitor pool status regularly

### 2. Long-Running Queries
**Cause**: Queries taking longer than timeout settings
**Solution**:
- Optimize slow queries
- Increase timeout settings if necessary
- Use query optimization techniques

### 3. Network Issues
**Cause**: Unstable network connection to database
**Solution**:
- Use retry logic (already implemented)
- Configure appropriate timeout values
- Monitor network connectivity

### 4. Database Server Overload
**Cause**: Database server under heavy load
**Solution**:
- Monitor database performance
- Optimize queries and indexes
- Consider database scaling

## 🛠️ Troubleshooting Steps

1. **Check Connection Configuration**:
   - Verify database credentials
   - Ensure host and port are correct
   - Check firewall settings

2. **Monitor Connection Pool**:
   ```javascript
   // Add this to your routes for debugging
   app.get('/debug/pool', (req, res) => {
     res.json(DatabaseUtils.getPoolStatus());
   });
   ```

3. **Test Connection Manually**:
   ```javascript
   // Test connection without Sequelize
   const { Client } = require('pg');
   const client = new Client({
     host: process.env.DB_DEVELOPMENT_HOST,
     user: process.env.DB_DEVELOPMENT_USER,
     password: process.env.DB_DEVELOPMENT_PASSWORD,
     database: process.env.DB_DEVELOPMENT_NAME,
   });
   
   try {
     await client.connect();
     console.log('Direct connection successful');
     await client.end();
   } catch (error) {
     console.error('Direct connection failed:', error);
   }
   ```

4. **Enable Sequelize Logging**:
   ```javascript
   // In your config.js, temporarily enable logging
   logging: console.log  // Instead of: logging: false
   ```

## 📈 Performance Optimization

### Connection Pool Tuning
Adjust pool settings based on your application needs:

- **High Traffic**: Increase `max` connections
- **Memory Constrained**: Decrease `max` connections
- **Fast Response**: Decrease `acquire` timeout
- **Resource Conservation**: Decrease `idle` timeout

### Monitoring Metrics
Track these metrics to optimize performance:
- Connection pool utilization
- Average query execution time
- Connection timeout frequency
- Database response times

## 🔒 Production Considerations

1. **SSL Configuration**: Uncomment SSL settings in production config
2. **Connection Limits**: Set appropriate pool limits for your database plan
3. **Monitoring**: Enable comprehensive monitoring in production
4. **Graceful Shutdown**: Ensure proper cleanup on application shutdown
5. **Error Handling**: Implement proper error handling and alerting

## 📚 Additional Resources

- [Sequelize Connection Pool Documentation](https://sequelize.org/docs/v6/other-topics/connection-pool/)
- [PostgreSQL Connection Best Practices](https://node-postgres.com/guides/project-structure)
- [Node.js Error Handling Best Practices](https://nodejs.org/en/docs/guides/error-handling/)

---

## Quick Start Checklist

- [ ] Updated `config.js` with pool and timeout settings
- [ ] Modified `src/models/index.js` for better connection handling
- [ ] Created `src/utils/database.js` utility file
- [ ] Updated `src/server.js` with monitoring and graceful shutdown
- [ ] Added environment variables to `.env`
- [ ] Tested connection with `npm run dev`
- [ ] Verified monitoring is working
- [ ] Implemented retry logic in critical services

Your application should now be much more resilient to connection timeout issues! 🎉 