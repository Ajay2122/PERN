import { Pool } from "pg";

const con = new Pool({
  user: "postgres",
  password: "root123",
  host: "localhost",
  port: 5432,
  database: "PERN",
});

con
  .connect()
  .then(() => {
    console.log("Connected to PostgreSQL");
  })
  .catch((err) => {
    console.error("Connection Error:", err.message);
  });

export default con;
