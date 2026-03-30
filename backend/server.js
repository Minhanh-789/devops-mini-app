require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let db;

// 🔥 CONNECT DB + RETRY
function connectDB() {
  db = mysql.createConnection({
    host: process.env.DB_HOST || "db",
    user: "root",
    password: "1234",
    database: "devops_db"
  });

  db.connect(err => {
    if (err) {
      console.log("❌ DB chưa sẵn sàng, thử lại...");
      setTimeout(connectDB, 2000);
    } else {
      console.log("✅ Connected to MySQL");
    }
  });
}

connectDB();

// GET
app.get("/products", (req, res) => {
  if (!db) return res.json([]);

  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.log("GET ERROR:", err);
      return res.json([]);
    }
    res.json(result);
  });
});

// POST
app.post("/products", (req, res) => {
  const { name, price } = req.body;

  if (!db) return res.status(500).json({ error: "DB not ready" });

  db.query(
    "INSERT INTO products(name, price) VALUES (?, ?)",
    [name, price],
    (err) => {
      if (err) {
        console.log("POST ERROR:", err);
        return res.status(500).json(err);
      }
      res.json({ message: "Added" });
    }
  );
});

app.listen(5000, () => console.log("🚀 Server running..."));