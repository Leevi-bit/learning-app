import "dotenv/config";
import mysql from "mysql2/promise";

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

await connection.execute(`
  CREATE TABLE IF NOT EXISTS learning_entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    topic VARCHAR(255) NOT NULL,
    entry_date DATE NOT NULL,
    learned TEXT NOT NULL,
    confidence INT NOT NULL,
    minutes INT NOT NULL
  )
`);

console.log("Table ready");
await connection.end();