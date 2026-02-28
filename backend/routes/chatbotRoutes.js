const router = require("express").Router();


// 🤖 Simple rule-based chatbot
router.post("/", (req, res) => {
  const msg = req.body.message.toLowerCase();

  // 🍱 Lunch suggestion
  if (msg.includes("lunch")) {
    return res.json({
      suggestion: "Veg Thali",
      reason: "Affordable lunch option within budget",
      estimated_cost: 100,
      time_required: 30
    });
  }

  // ⏰ Free time suggestion
  if (msg.includes("2 hours") || msg.includes("two hours")) {
    return res.json({
      suggestion: "Attend Coding Workshop",
      reason: "Fits your available free time",
      estimated_cost: 0,
      time_required: 120
    });
  }

  // 🎯 Default response
  res.json({
    suggestion: "Explore campus cafeteria or events",
    reason: "No specific request detected",
    estimated_cost: 0,
    time_required: 60
  });
});

module.exports = router;