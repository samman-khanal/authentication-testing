import User from "../models/User.js";
import bcrypt from "bcryptjs";

const register = async (data) => {
  const user = await User.findOne({ email: data.email });

  if (user) throw { statusCode: 400, message: "User already exists." };

  const hashedPassword = bcrypt.hashSync(data.password);

  const registeredUser = await User.create({
    username: data.username,
    email: data.email,
    password: hashedPassword,
    phoneNumber: data.phoneNumber,
    role: data.role,
  });
  // return {
  //     _id: registeredUser._id,
  //     username: registeredUser.username,
  //     email: registeredUser.email,
  //     phoneNumber: registeredUser.phoneNumber,
  //     role: registeredUser.role,
  // };
  return {
    registeredUser,
  };
};

const login = async (data) => {
  const user = await User.findOne({ email: data.email });

  if (!user) throw { statusCode: 404, message: "User not found" };

  const isPasswordMatch = bcrypt.compareSync(data.password, user.password);

  if (!isPasswordMatch)
    throw { statusCode: 400, message: "Incorrect email or password." };

  return {
    _id: user._id,
    username: user.username,
    email: user.email,
    phoneNumber: user.phoneNumber,
    role: user.role,
  };
};

export default { register, login };
