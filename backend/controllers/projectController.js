const db = require("../db");

// CREATE PROJECT
exports.createProject = (req, res) => {
    const { name, description } = req.body;
    const created_by = req.user.id;

    if (!name) {
        return res.status(400).json({ error: "Project name is required" });
    }

    const query = `INSERT INTO projects (name, description, created_by) VALUES (?, ?, ?)`;

    db.query(query, [name, description, created_by], (err) => {
        if (err) return res.status(500).json({ error: err });

        res.json({ message: "Project created successfully" });
    });
};

// GET PROJECT BY ID
exports.getProjectById = (req, res) => {
    const projectId = req.params.id;

    const query = "SELECT * FROM projects WHERE id = ?";

    db.query(query, [projectId], (err, results) => {
        if (err) return res.status(500).json({ error: "Database query error" });

        if (results.length === 0)
            return res.status(404).json({ message: "Project not found" });

        res.json(results[0]);
    });
};

// GET ALL PROJECTS FOR LOGGED-IN USER

exports.getProjects = (req, res) => {
    const userId = req.user.id;

    const query = "SELECT * FROM projects WHERE created_by = ?";

    db.query(query, [userId], (err, results) => {
        if (err) {
            console.error("Error fetching projects:", err);
            return res.status(500).json({
                message: "Server error while fetching projects",
            });
        }

        return res.status(200).json({
            message: "Projects fetched successfully",
            projects: results,
        });
    });
};


// UPDATE PROJECT
exports.updateProject = (req, res) => {
    const { name, description, status } = req.body;
    const { id } = req.params;

    const query = `
        UPDATE projects 
        SET name = ?, description = ?, status = ?
        WHERE id = ?
    `;

    db.query(query, [name, description, status, id], (err, results) => {
        if (err) return res.status(500).json({ error: "Database query error" });

        if (results.affectedRows === 0)
            return res.status(404).json({ message: "Project not found" });

        res.json({ message: "Project updated successfully" });
    });
};

// DELETE PROJECT
exports.deleteProject = (req, res) => {
    const { id } = req.params;

    db.query(`DELETE FROM projects WHERE id = ?`, [id], (err, results) => {
        if (err) return res.status(500).json({ error: "Database query error" });

        if (results.affectedRows === 0)
            return res.status(404).json({ message: "Project not found" });

        res.json({ message: "Project deleted successfully" });
    });
};
