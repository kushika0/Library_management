const express = require("express");
const router = express.Router();
const { issueBook } = require("../controllers/issueController");

router.post("/issue", issueBook);

module.exports = router;