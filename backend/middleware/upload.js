import multer from "multer";
import path from "path";

// storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// file filter
const fileFilter = (req, file, cb) => {
  // PDF
  if (file.fieldname === "document") {
    if (
      file.mimetype === "application/pdf" ||
      file.originalname.toLowerCase().endsWith(".pdf")
    ) {
      return cb(null, true);
    } else {
      return cb(new Error("Only PDF allowed"), false);
    }
  }

  // Image
  if (file.fieldname === "image") {
    if (
      file.mimetype.startsWith("image/") ||
      file.originalname.toLowerCase().match(/\.(jpg|jpeg|png)$/)
    ) {
      return cb(null, true);
    } else {
      return cb(new Error("Only image allowed"), false);
    }
  }

  cb(new Error("Invalid file field"), false);
};

// multiple fields
export const upload = multer({ storage, fileFilter });