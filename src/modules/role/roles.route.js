const express = require('express');
const router = express.Router();
const Role = require('./roles.model');

// Get all roles
router.get('/', async (req, res) => {
    try {
        const roles = await Role.find();
        res.status(200).json(roles);
    } catch (error) {
        res.status(500).json({ message: "Error fetching roles", error: error.message });
    }
});

// Get role by id
router.get('/:id', async (req, res) => {
    try {
        const role = await Role.findOne({ id: req.params.id });
        if (!role) {
            return res.status(404).json({ message: "Role not found" });
        }
        res.status(200).json(role);
    } catch (error) {
        res.status(500).json({ message: "Error fetching role", error: error.message });
    }
});

module.exports = router;