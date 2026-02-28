const router = require("express").Router();
const db = require("../db");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// 🔐 Only admin allowed
router.use(auth, role("admin"));


// ➕ Add Food
router.post("/food", (req, res) => {
  const { name, price, type, description } = req.body;

  db.query(
    "INSERT INTO foods (name,price,type,description) VALUES (?,?,?,?)",
    [name, price, type, description],
    () => res.send("Food added")
  );
});


// ❌ Delete Food
router.delete("/food/:id", (req, res) => {
  db.query("DELETE FROM foods WHERE id=?", [req.params.id],
    () => res.send("Food deleted"));
});


// ➕ Add Event
router.post("/event", (req, res) => {
  const { title, category, time_required, description } = req.body;

  db.query(
    "INSERT INTO events (title,category,time_required,description) VALUES (?,?,?,?)",
    [title, category, time_required, description],
    () => res.send("Event added")
  );
});


// ❌ Delete Event
router.delete("/event/:id", (req, res) => {
  db.query("DELETE FROM events WHERE id=?", [req.params.id],
    () => res.send("Event deleted"));
});


// 👥 View Users
router.get("/users", (req, res) => {
  db.query("SELECT id,name,email,role FROM users",
    (e, result) => res.json(result));
});

module.exports = router;