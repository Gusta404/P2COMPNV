const mysql = require("mysql2");

const connection = mysql.createPool({
  host: "serverdbp2.mysql.database.azure.com",
  user: "useradmin",
  password: "admin@123",
  database: "DB_GUSTAVO_PORTO",
});

module.exports = connection;
