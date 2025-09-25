const express = require("express");
const multer = require("multer");
const {login,register, getAllUsers, approveUser, rejectUser, getPendingUsers, getApprovedUsers, deleteUser, getUserById} = require("./user.controllers");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/pending",getPendingUsers)
router.get("/",getAllUsers);
router.post("/login",login);
router.post("/register",upload.single("file"),register);
router.get("/:id/approve",approveUser);
router.get("/:id/reject",rejectUser);
router.get("/approved",getApprovedUsers);
router.delete("/:id", deleteUser);
router.get("/:id", getUserById);


module.exports=router;