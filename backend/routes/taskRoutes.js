const express = require("express");
const { getTasks, createTask } = require("../controllers/taskController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:project_id", auth, getTasks);
router.post("/create", auth, createTask);

module.exports = router;
