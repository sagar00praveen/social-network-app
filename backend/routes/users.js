const express = require("express");

const router = express.Router();

router.get("/users", (req, res) => {
  res.json([
    { name: "Praveen" },
    { name: "Rahul" }
  ]);
});

module.exports = router;