const path = require("path");
const mysql = require("mysql2");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const dbHost = process.env.DB_HOST || "localhost";
const dbPort = process.env.DB_PORT
  ? Number(process.env.DB_PORT)
  : 3306;
const dbUser = process.env.DB_USER || "root";
const dbPassword = process.env.DB_PASSWORD || "";
const dbName = process.env.DB_NAME || "service_auto";

const connectionConfig = {
  host: dbHost,
  port: dbPort,
  user: dbUser,
  password: dbPassword,
  database: dbName,
};

if (process.env.DB_SOCKET) {
  connectionConfig.socketPath = process.env.DB_SOCKET;
}

const db = mysql.createConnection(connectionConfig);

db.connect((error) => {
  if (error) {
    console.error("MySQL connection failed:", error.message);
    return;
  }

  console.log("MySQL connected");
});

module.exports = db;