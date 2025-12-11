const express = require("express");
const { getInvoices, createInvoice } = require("../controllers/invoiceController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, getInvoices);
router.post("/create", auth, createInvoice);

module.exports = router;
