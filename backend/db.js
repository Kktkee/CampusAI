const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "campus",
  password: "1234",
  database: "campusai"
});

db.connect(err => {
  if (err) {
    console.error("DB Connection Failed ❌", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

module.exports = db;