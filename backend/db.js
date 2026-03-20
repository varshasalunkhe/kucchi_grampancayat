const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "kuchi_grampanchayat",
  password: "pgadmin",
  port: 5432,
});

module.exports = pool;