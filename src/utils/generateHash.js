import bcrypt from "bcryptjs";

/**
 * Generate a hashed password from a plain password
 * @param {string} password - The plain text password
 * @returns {Promise<string>} - The hashed password
 */
async function generateHash(password) {
    const saltRounds = 10; // higher number = more secure but slower
    const hash = await bcrypt.hash(password, saltRounds);
    return hash;
}

// Example usage
(async () => {
    const plainPassword = "black@123";
    const hashedPassword = await generateHash(plainPassword);
    console.log("Plain Password:", plainPassword);
    console.log("Hashed Password:", hashedPassword);
})();
