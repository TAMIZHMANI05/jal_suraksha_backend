const Role = require('./roles.model');

const getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find();
        res.status(200).json(roles);
    } catch (error) {
        console.error("Error fetching roles:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const getRoleById = async (req, res) => {
    try {
        const role = await Role.findOne({ id: req.params.id });
        if (!role) {
            return res.status(404).json({ message: "Role not found" });
        }
        res.status(200).json(role);
    } catch (error) {
        console.error("Error fetching role:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    getAllRoles,
    getRoleById
};