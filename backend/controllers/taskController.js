const db = require("../db");

exports.getTasks = (req, res) => {
    const { project_id } = req.params;

    db.query("SELECT * FROM tasks WHERE project_id = ?", [project_id], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
};

exports.createTask = (req, res) => {
    const { project_id, title } = req.body;

    db.query(
        "INSERT INTO tasks (project_id, title) VALUES (?, ?)",
        [project_id, title],
        (err) => {
            if (err) return res.status(500).json({ error: err });

            res.json({ message: "Task added" });
        }
    );
};
