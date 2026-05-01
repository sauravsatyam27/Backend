const express = require("express");
const router = express.Router(); 

const { signup, login } = require("../controller/Auth");
const { auth, isStudent, isAdmin } = require("../middleware/auth");

// Signup route
router.post("/signup", signup);
router.post("/login", login);

router.get("/test", auth, (req, res) => {
  res.json({
    sucess: true,
    message: "Welcome to the protected TEST",
  });
});

// protected route
router.get("/student", auth, isStudent, (req, res) => {
  res.json({
    sucess: true,
    message: "Welcome to the protected right for Student",
  });
});

router.get("/admin", auth, isAdmin, (req, res) => {
  res.json({
    sucess: true,
    message: "Welcome to the protected right for Admin",
  });
});

module.exports = router;
