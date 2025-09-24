const bcrypt = require("bcryptjs");
const User = require("./user.model");
const { v4: uuidv4 } = require("uuid");
const jwt = require("jsonwebtoken");
const { jwt_secret, jwt_exp } = require("../../config/index");
const cloudinary = require("../../utils/cloudinary");



const register = async (req, res) => {
  try {    
    const jsonData = req.body.data;
    const { fullname, email, password, phone_number, role } = JSON.parse(jsonData);

    // Validate if PDF file exists
    if (!req.file) {
      return res.status(400).json({ message: "PDF document is required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ fullname }, { email }] });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Fullname or email already exists" });
    }

     // Upload PDF to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path);

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      id: uuidv4(),
      fullname,
      email,
      password: hashedPassword,
      phone_number,
      role,
      document_url: result.secure_url,
      is_verified: false,
      is_active: true,
    });

    await newUser.save();
    res.status(201).json({
      message: "User registered successfully.",
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign({ id: user.id,email:user.email }, jwt_secret , {
      expiresIn: jwt_exp,
    });

    await user.save();
    res.status(200).json({
      message: "Login successful",
      token,
       user: {
                id: user.id,
                fullname: user.fullname,
                email: user.email,
                role: user.role,
                is_verified: user.is_verified
            }
    });
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllUsers = async (req,res)=>{
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports={
    login,
    register,
    getAllUsers
};