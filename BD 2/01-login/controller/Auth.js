const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// ======================= Signup =======================

exports.signup = async (req, res) => {
  try {
    // get data from request body
    const { name, email, password, role } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // secure password
    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(password, 10); //
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error in hashing password",
      });
    }
    

    // create entry for user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    // success response
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        id: user._id,  // jo user ki id hai
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({
      success: false,
      message: "User registration failed, please try again.",
      error: error.message, // helpful for debugging
    });
  }
};



// ======================= Login =======================

exports.login = async (req, res) => {
  try {
    // data fetch
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter the details carefully",
      });
    }

    const user = await User.findOne({ email });

    // if not registered
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Please register first",
      });
    }

    // payload creation
    const payload = {
      email: user.email,
      id: user._id,
      role: user.role,
    };

    // verify password and generate JWT token
    
    if (await bcrypt.compare(password, user.password)) // password verification
       {
      let token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "2h",
      });

      // convert to plain object
      let userObj = user.toObject();
      userObj.token = token;
      delete userObj.password; // remove password completely

      const options = {
        expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        httpOnly: true,
      };

      return res.cookie("token", token, options).status(200).json({
        success: true,
        token,
        user: userObj,
        message: "User logged in successfully",
      });
    } else {
      return res.status(403).json({
        success: false,
        message: "Password Incorrect",
      });
    }
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Login failed, please try again.",
      error: error.message, // helpful for debugging
    });
  }
};

  