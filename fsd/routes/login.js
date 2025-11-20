const express = require("express");
const router = express.Router();
const user = require("../data/user");

router.post("/", (req, res) => {
  const { username, password } = req.body;
  if (username === user.username && password === user.password) {
    return res.json({
      success: true,
      message: "Login successful!"
    });
  }
  return res.json({
    success: false,
    message: "Invalid credentials"
  });
});

module.exports = router;
