import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// ADMIN LOGIN
export const adminLogin = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM admins WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    try {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ message: "Server error" });
      }

      // Email not found
      if (result.length === 0) {
        return res.status(404).json({ message: "Email not found" });
      }

      const admin = result[0];

      //  Password compare
      const isMatch = await bcrypt.compare(password, admin.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Incorrect password" });
      }

      // Generate JWT
      const token = jwt.sign(
        { id: admin.id, role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

    


//cookie token store

        res.cookie("token", token, {
          httpOnly: true,
          secure: false,
          sameSite: "Lax",
          maxAge: 24*60*60*1000,
          path: "/",
        });

        return res.status(200).json({
          message: "Admin login successful",
          user:{
            id: admin.id,
            role: "admin",
          },
        });

    } catch (error) {
      console.error("Login Error:", error);
      return res.status(500).json({ message: "Server error" });
    }
  });
};


//  GET PENDING CAMPAIGNS
export const getPendingCampaigns = (req, res) => {
  const sql = "SELECT * FROM campaigns WHERE status = 'pending'";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

//  APPROVE CAMPAIGN
export const approveCampaign = (req, res) => {
  const { id } = req.params;

  console.log("Approving campaign ID:", id); 

  const sql = "UPDATE campaigns SET status = 'approved' WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "DB error" });
    }

    //  IMPORTANT CHECK
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    console.log("Updated rows:", result.affectedRows);

    return res.json({ message: "Campaign approved successfully" });
  });
};

//  REJECT CAMPAIGN
export const rejectCampaign = (req, res) => {
  const { id } = req.params;

  const sql = "UPDATE campaigns SET status = 'rejected' WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Campaign rejected " });
  });
};