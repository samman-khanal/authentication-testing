// ! Importing the necessary modules
import dotenv from "dotenv";
dotenv.config();

// ! Configuring the application settings
const config = {
  NAME: process.env.NAME, //? Default application name
  PORT: process.env.PORT, //? Default to 8000 if PORT is not set
  MONGO_URL: process.env.MONGO_URL, //? Default MongoDB URL
  JWT_SECRET: process.env.JWT_SECRET, // ? JWT Secret Key

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
};

console.log(`Name: ${config.NAME}`); //? Log the application name for debugging
console.log(`Port: ${config.PORT}`); //? Log the port for debugging
console.log(`MongoDB URL: ${config.MONGO_URL}`); //? Log the MongoDB URL for debugging

export { config };
