const db = require("../db");

exports.getInvoices = (req, res) => {
    db.query("SELECT * FROM invoices", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
};

exports.createInvoice = (req, res) => {
    const { project_id, amount, description, invoice_date } = req.body;

    const query = `INSERT INTO invoices (project_id, amount, description, invoice_date)
                   VALUES (?, ?, ?, ?)`;

    db.query(query, [project_id, amount, description, invoice_date], (err) => {
        if (err) return res.status(500).json({ error: err });

        res.json({ message: "Invoice created successfully" });
    });
};
