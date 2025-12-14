import userService from "../services/userService.js";

// !  create
const createUser = async (req, res) => {
    try {
        const createdData = await userService.createUser(req.body);
        res.status(201).json(createdData);
    }
    catch (error) {
        res.status(500).send(error.message);
    }
};

// ! all users
const getAllUsers = async (req, res) => {
    const allUsers = await userService.getAllUsers();
    res.json(allUsers);
};

// ! user bu ID
const getUserByID = async (req, res) => {
    const id = req.params.id;
    const userById = await userService.getUserByID(id);
    res.json(userById);
};

// ! update
const updateUser = async (req, res) => {
    const id = req.params.id;
    try {
        const updatedData = await userService.updateUser(id, req.body);
        res.status(201).json(updatedData);
    }
    catch (error) {
        res.status(500).send(error.message);
    }
};

// ! delete
const deleteUser = async (req, res) => {
    const id = req.params.id;
    try {
        await userService.deleteUser(id);
        res.send(`User with ID: ${id} deleted successfully.`);
    }
    catch (error) {
        res.status(500).send(error.message);
    }
};

export default { createUser, getAllUsers, getUserByID, updateUser, deleteUser };
