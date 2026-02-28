const router = require("express").Router();
const db = require("../db");
const auth = require("../middleware/auth");
const { foodRecommend } = require("../utils/recommend");

router.get("/recommend", auth, (req, res) => {
  db.query("SELECT * FROM foods", (e, foods) => {
    db.query("SELECT * FROM users WHERE id=?", [req.user.id], (e, u) => {
      res.json(foodRecommend(foods, u[0]));
    });
  });
});

module.exports = router;