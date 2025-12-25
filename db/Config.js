import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "your_db",
  password: "your_pass",
  port: 5432,
});

export default pool;
