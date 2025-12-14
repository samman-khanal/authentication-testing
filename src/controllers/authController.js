//  Importing the necessary modules
import authService from "../services/authService.js";
import { createToken } from "../utils/jsonWebToken.js";

// ! register controller
const register = async (req, res) => {
  const input = req.body;
  console.log(input);
  try {
    if (!input.password) {
      return res.status(400).send("Password is required.");
    }
    if (!input.confirmPassword) {
      return res.status(400).send("Confirm password is required.");
    }
    if (input.password !== input.confirmPassword) {
      return res.status(400).send("Passwords do not match.");
    }
    const data = await authService.register(input);

    const authToken = createToken(data);

    res.cookie("authToken", authToken, { maxAge: 24 * 60 * 60 * 1000 });

    // res.status(201).json(data);
    res.status(201).json({ data, authToken });//!
  } catch (error) {
    res.status(error.statusCode || 500).send(error.message);
  }
};

// ! login controller
const login = async (req, res) => {
  const input = req.body;
  try {
    if (!input) {
      return res.status(400).send("Fields cannot be empty.");
    }
    if (!input.email) {
      return res.status(400).send("Email is required.");
    }
    if (!input.password) {
      return res.status(400).send("Password is required.");
    }
    const data = await authService.login(input);

    const authToken = createToken(data);

    res.cookie("authToken", authToken, { maxAge: 24 * 60 * 60 * 1000 });

    // res.json(data);
    res.status(201).json({ data, authToken }); //! 
  } catch (error) {
    res.status(error.statusCode || 500).send(error.message);
  }
};

// ! logout controller
const logout = (req, res) => {
  res.clearCookie("authToken");

  res.json({ message: "User logged out successfully." });
};

export default { register, login, logout };
