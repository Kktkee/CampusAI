require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/foods", require("./routes/foodRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/chat", require("./routes/chatbotRoutes"));

app.listen(5000, () => console.log("Server running"));