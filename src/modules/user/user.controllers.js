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
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email already exists" });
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
      success: true,
      message: "User registered successfully.",
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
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
      success: true,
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

// approve users

const approveUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Find and update user
        const user = await User.findOneAndUpdate(
            { id: id, is_verified: false },  // Only update if not already verified
            { 
                is_verified: true,
                updated_at: new Date()
            },
            { new: true }  // Return updated document
        ).select('-password -document_url');

        if (!user) {
            console.error(`Approve user failed: No user found with id ${id}`);
            return res.status(404).json({ 
                message: "User not found or already approved" 
            });
        }

        console.log(`User approved successfully: ${id}`);
        res.status(200).json({
            message: "User approved successfully",
            user
        });

    } catch (error) {
        console.error("Error approving user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};


//reject user

const rejectUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Find and update user (soft delete by setting is_active to false)
        const user = await User.findOneAndUpdate(
            { id: id, is_active: true },  // Only update if currently active
            { 
                is_active: false,
                updated_at: new Date()
            },
            { new: true }  // Return updated document
        ).select('-password -document_url');

        if (!user) {
            console.error(`Reject user failed: No user found with id ${id}`);
            return res.status(404).json({ 
                message: "User not found or already rejected" 
            });
        }

        console.log(`User rejected successfully: ${id}`);
        res.status(200).json({
            message: "User rejected successfully",
            user
        });

    } catch (error) {
        console.error("Error rejecting user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// get pending users

const getPendingUsers = async (req, res) => {
  try {
    const pendingUsers = await User.find({
      is_verified: false,
      is_active: true
    }).select('-password'); // Exclude sensitive data

    if (pendingUsers.length === 0) {
      return res.status(200).json({
        message: "No pending users found",
        data: []
      });
    }

    console.log(`Found ${pendingUsers.length} pending users`);
    res.status(200).json({
      message: "Pending users retrieved successfully",
      count: pendingUsers.length,
      data: pendingUsers
    });
  } catch (error) {
    console.error("Error fetching pending users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//Get approved Users

const getApprovedUsers = async (req, res) => {
  try {
    const approvedUsers = await User.find({
      is_verified: true,
      is_active: true
    }).select('-password'); // Exclude sensitive data

    if (approvedUsers.length === 0) {
      return res.status(200).json({
        message: "No approved users found",
        data: []
      });
    }

    console.log(`Found ${approvedUsers.length} approved users`);
    res.status(200).json({
      message: "Approved users retrieved successfully",
      count: approvedUsers.length,
      data: approvedUsers
    });
  } catch (error) {
    console.error("Error fetching approved users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//Delete User

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Find user first to check if exists
        const user = await User.findOne({ id });
        if (!user) {
            console.error(`Delete user failed: No user found with id ${id}`);
            return res.status(404).json({ 
                message: "User not found" 
            });
        }

        // Delete user's document from Cloudinary if exists
        if (user.document_url) {
            const publicId = user.document_url.split('/').pop().split('.')[0];
            await cloudinary.uploader.destroy(publicId);
        }

        // Delete user from database
        await User.findOneAndDelete({ id });

        console.log(`User deleted successfully: ${id}`);
        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting user:", {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString()
        });
        res.status(500).json({ 
            message: "Error deleting user" 
        });
    }
};

//Get User By ID

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findOne({ id })
            .select('-password -document_url'); // Exclude sensitive data

        if (!user) {
            console.error(`Get user failed: No user found with id ${id}`);
            return res.status(404).json({ 
                message: "User not found" 
            });
        }

        console.log(`User retrieved successfully: ${id}`);
        res.status(200).json({
            message: "User retrieved successfully",
            data: user
        });

    } catch (error) {
        console.error("Error fetching user:", {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString()
        });
        res.status(500).json({ 
            message: "Error fetching user" 
        });
    }
};

module.exports={
    login,
    register,
    getAllUsers,   
    approveUser,
    rejectUser,
    getPendingUsers,
    getApprovedUsers,
    deleteUser,
    getUserById

};