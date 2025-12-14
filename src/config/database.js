// ! Importing the necessary modules
import mongoose from "mongoose";
import { config } from "./config.js";

// ! Function to connect to the MongoDB database
async function connectDB() {
    try {
        const status = await mongoose.connect(config.MONGO_URL);
        console.log(`MongoDB is connected on: ${status.connection.host}`);    // ? Logs where the database is connected 
    }
    catch (error) {
        console.log(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);    // ? Terminate the process with failure
    }
};

export default connectDB;
