const app = require('./app');
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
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