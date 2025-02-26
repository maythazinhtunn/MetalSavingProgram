# Node.js Project Setup

  

This guide will walk you through setting up and running the Node.js project.

  

## Prerequisites

  

Before you begin, ensure you have the following installed:

  

- [Node.js](https://nodejs.org/) (v16 or higher recommended)

- [npm](https://www.npmjs.com/) (comes with Node.js)

- [PostgreSQL](https://www.postgresql.org/) (for the database)

- [Sequelize CLI](https://sequelize.org/docs/v6/other-topics/migrations/) (for database migrations)

  

## Step 1: Clone the Repository

  

Clone the project repository to your local machine:

  

bash

```

git clone https://github.com/myominkyaw1661994/GBNX_BACKEND.git

cd GBNX_BACKEND

```

## Step 2: Add `.env` File

#### Copy the `.env.example` file

Run the following command in your terminal to create a new `.env` file by copying `.env.example`:
```
cp .env.example .env
```

#### Edit the `.env` file

Open the `.env` file in your preferred text editor and update the values as needed. Example:
```
DB_DEVELOPMENT_USER=your_username
DB_DEVELOPMENT_PASSWORD=your_password
DB_DEVELOPMENT_NAME=your_database
DB_DEVELOPMENT_HOST=localhost
```
#### Save and Exit
After updating the values, save the file and close the editor.
  

## Step 3: Install Dependencies

  

Install all the required dependencies by running:

```

npm install

```

## Step 4: Set Up the Database

  

### Run Migrations

  

Use Sequelize CLI to run database migrations:

```

npx sequelize-cli db:migrate --config=config.js

```

### Run Seeder
Use Sequelize CLI to run database seeder:

```

npx sequelize-cli db:seed:all --config=config.js

```

## Step 5: Start the Application

  

Once the setup is complete, start the application by running:

```

npm start dev

```