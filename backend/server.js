/*
const express = require("express");
const cors = require("cors");   // <-- ADD THIS
require("dotenv").config();

const app = express();

// MIDDLEWARE
app.use(cors());                // <-- ADD THIS
app.use(express.json());

// ROUTES
const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");

app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/invoices", invoiceRoutes);





app.post("/register", (req, res) => {
  const { username, password } = req.body;

  console.log("Received:", username, password);

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  return res.status(200).json({ message: "User registered successfully" });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
*/
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");

app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/insights", require("./routes/insightRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));



app.listen(5000, () => {
  console.log("Server running on port 5000")
})
