import bcrypt from "bcryptjs";
// Hardcoded password and its hash
const plainPassword = "black@123"; // Example plain password
const hashedPassword = "$2b$10$P0OJJaE/G2XC2hmKnWS.weS1WHzlRUIX3/xooG/RsfTzGgZcTgaJ2"; // Example hash for "mySecret123"

async function checkPassword(password) {
    const match = await bcrypt.compare(plainPassword, hashedPassword);
    if (match) {
        console.log("Password is correct!");
    } else {
        console.log("Password is incorrect!");
    }
}

// Test
checkPassword("mySecret123"); // correct
checkPassword("wrongPassword"); // incorrect
