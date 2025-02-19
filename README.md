# Node.js Project Setup

This guide will walk you through setting up and running the Node.js project.

## Prerequisites

Before you begin, ensure you have the following installed:

-   [Node.js](https://nodejs.org/)  (v16 or higher recommended)
    
-   [npm](https://www.npmjs.com/)  (comes with Node.js)
    
-   [PostgreSQL](https://www.postgresql.org/)  (for the database)
    
-   [Sequelize CLI](https://sequelize.org/docs/v6/other-topics/migrations/)  (for database migrations)

## Step 1: Clone the Repository

Clone the project repository to your local machine:

bash
```
git clone <repository-url>
cd <project-folder>
```
## Step 2: Add  `config.js`  File

Create a  `config.js`  file in the root directory of the project under config folder and add the following configuration:
```
module.exports = {
  development: {
    username: "database_username",
    password: "your_password",
    database: "your_database",
    host: "localhost",
    dialect: "postgres",
  },
  production: {
     username: "database_username",
    password: "your_password",
    database: "your_database",
    host: "localhost",
    dialect: "postgres",
  },
};
```

Make sure to replace the values with your actual database credentials if needed.

## Step 3: Install Dependencies

Install all the required dependencies by running:
```
npm  install
```
## Step 4: Set Up the Database

### Run Migrations

Use Sequelize CLI to run database migrations:
```
npx sequelize-cli db:migrate
```
## Step 5: Start the Application

Once the setup is complete, start the application by running:
```
npm start dev
```
