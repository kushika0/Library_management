const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/members", require("./routes/memberRoutes"));
app.use("/api/issues", require("./routes/issueRoutes"));

app.get("/", (req, res) => {
  res.send("Library Management Backend Running");
});

// ❗ DO NOT REMOVE
process.on("uncaughtException", err => {
  console.error("UNCAUGHT EXCEPTION:", err.message);
});

process.on("unhandledRejection", err => {
  console.error("UNHANDLED PROMISE:", err.message);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
