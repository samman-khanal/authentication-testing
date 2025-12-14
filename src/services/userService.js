import User from "../models/User.js";
import bcrypt from "bcryptjs";

const createUser = async (data) => {
    const hashedPassword = bcrypt.hashSync(data.password);

    const createdUser = await User.create({
    
        username: data.username,
        email: data.email,
        password: hashedPassword,
        phoneNumber: data.phoneNumber,
        role: data.role,
    });
    // const createdUser = await User.create(data);

    return createdUser;
};

const getAllUsers = async () => {
    const getUsers = await User.find();
    return getUsers;
};

const getUserByID = async (id) => {
    const userByID = await User.findOne({ _id: id });
    return userByID;
};

const updateUser = async (id, data) => {
    const updatedUser = await User.findByIdAndUpdate(id, data, { new: true });
    return updatedUser;
};

const deleteUser = async (id) => {
    await User.findByIdAndDelete(id);
};

export default { createUser, getAllUsers, getUserByID, updateUser, deleteUser };
