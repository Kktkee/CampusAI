const router = require("express").Router();
const db = require("../db");
const auth = require("../middleware/auth");
const { eventRecommend } = require("../utils/recommend");


// 🎯 Get Recommended Events
router.get("/recommend", auth, (req, res) => {
  db.query("SELECT * FROM events", (e, events) => {
    const rec = eventRecommend(events);
    res.json(rec);
  });
});

module.exports = router;