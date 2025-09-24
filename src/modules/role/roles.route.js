const express = require("express");
const router = express.Router();
const { getAllRoles, getRoleById, createRole } = require("./roles.controller");


router.get("/", getAllRoles);
router.post("/", createRole);
router.get("/:id", getRoleById);

module.exports = router;
