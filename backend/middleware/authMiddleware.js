import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();







// VERIFY TOKEN (ONLY)


export const verifyToken = (req, res, next) => {
  try {
    let token;

    //  1. Check cookie first (NEW SYSTEM)
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    //  2. Fallback to header (OLD SYSTEM / Postman)
    else if (req.headers.authorization) {
      token = req.headers.authorization.split(" ")[1];
    }

    //  No token
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // { id, role }

    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid token" });
  }
};



