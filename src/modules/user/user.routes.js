const express = require("express");
const multer = require("multer");
const {login,register, getAllUsers} = require("./user.controllers");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/login",login);
router.post("/register",upload.single("file"),register);
router.get("/",getAllUsers);

module.exports=router;