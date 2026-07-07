

import bcrypt from "bcrypt";
const generateHash = async() => {
    const password = "admin123";
    const hash = await bcrypt.hash(password, 10);

    console.log("Hashed Password", hash);
};

generateHash();