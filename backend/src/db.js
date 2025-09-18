import mysql from "mysql2";

// Create connection
export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "vivien@2005",
  database: "todo_app_db"
});

// Connect
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("Connected to MySQL database");
  }
});
