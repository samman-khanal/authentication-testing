// ! Importing the necessary modules
import mongoose from "mongoose";

// * Defining the User schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required."]
    },

    email: {
        type: String,
        required: [true, "Email is required."],
        unique: true,
        validate: {
            validator: (value) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    // ? Regex for validating email format
                return emailRegex.test(value);
            },
            message: "Please enter a valid email address."
        },
    },

    password: {
        type: String,
        required: [true, "Password is required."],
        minlength: [8, "Password must be at least 8 characters long."],
    },

    role: {
        type: [String],
        enum: ["user", "admin"],
        default: "user",
    },

    phoneNumber: {
        type: String,
        required: [true, "Phone number is required."],
        validate: {
            validator: (value) => {
                const phoneRegex = /^\d{10}$/;      // ? Regex for 10-digit phone numbers
                return phoneRegex.test(value);
            },
            message: "Please enter a valid phone number."
        },
    },

    profileImage: {
        type: String,
    },

    createdDate: {
        type: Date,
        default: Date.now(),    // ? Default to current date
        immutable: true,
    },
});

const userModel = mongoose.model("User", userSchema);

export default userModel;
