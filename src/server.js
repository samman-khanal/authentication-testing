//! Importing the necessary modules
import express from "express";
import bodyParser from "body-parser";

// ! Importing the user made modules
import userRoutes from "./routes/userRoute.js";
import authRoutes from "./routes/authRoute.js";
import connectDB from "./config/database.js";
import {config} from "./config/config.js";

// ! Initializing express in a variable
const app = express();

// ! Method for database connectivity
connectDB();

//! Middleware to parse JSON data
app.use(bodyParser.json());

// !  Mounting the routes

// ? User Routes [Route for basic user CRUD]
app.use("/api/users", userRoutes);      //* http://localhost:8000/api/users/

// ? Auth Routes [Route for user registration and login]
app.use("/api/auth", authRoutes);       //* http://localhost:8000/api/auth/

//! Defining a default route with a simple response
app.get("/", (req, res) => {
    res.send("Server is running....");
});

// ? Handling 404 errors for undefined routes
app.use((req, res) => {
    res.status(404).send("Route not found");
});

// ! Defining the port for the server to listen
const PORT = config.PORT;

//! Starting the server and listening on the specified port
app.listen(PORT, () => {
    console.log(`\nServer is running on port: ${PORT}`);
    console.log(`URL of the server is: http://localhost:${PORT}\n`);
});
