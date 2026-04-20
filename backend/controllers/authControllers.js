import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// register
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // EMPTY CHECK
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // NAME (min 3 alphabets)
    const nameRegex = /^[A-Za-z ]{3,20}$/;
    if (!nameRegex.test(name)) {
      return res.status(400).json({ message: "Invalid name" });
    }

    // EMAIL
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }

    // PHONE (10 digit, not all zero)
    const phoneRegex = /^[1-9][0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ message: "Invalid phone number" });
    }

    // PASSWORD (min 8 char)
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    // Check existing user
    const checkSql = "SELECT * FROM users WHERE email = ?";
    db.query(checkSql, [email], async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.status(400).json({ message: "Email already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const insertSql = `
        INSERT INTO users (name, email, phone, password)
        VALUES (?, ?, ?, ?)
      `;

      db.query(insertSql, [name, email, phone, hashedPassword], (err, result) => {
        if (err) return res.status(500).json(err);

        // direct login after register
        const token = jwt.sign(
          { id: result.insertId },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );

        res.status(201).json({
          message: "User registered successfully",
          token,
          user: {
            id: result.insertId,
            name,
            email
          }
        });
      });
    });

  } catch (error) {
    res.status(500).json(error);
  }
};


// LOGIN 
export const loginUser = (req, res) => {
  try {
    const { email, password } = req.body;

    // EMPTY CHECK
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // EMAIL FORMAT
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(400).json({ message: "Email not found" });
      }

      const user = result[0];

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Incorrect password" });
      }

      // JWT NO ROLE
      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    });

  } catch (error) {
    res.status(500).json(error);
  }
};