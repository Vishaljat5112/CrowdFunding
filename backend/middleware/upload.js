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
  if (file.fieldname === "document") {

    const allowedMimeTypes = [
      "application/pdf",

      // Images
      "image/jpeg",
      "image/png",
      "image/jpg",
      "image/webp"
    ];

    const allowedExtensions = [
      ".pdf",
      ".jpg",
      ".jpeg",
      ".png",
      ".webp"
    ];

    const isMimeValid = allowedMimeTypes.includes(file.mimetype);
    const isExtValid = allowedExtensions.some(ext =>
      file.originalname.toLowerCase().endsWith(ext)
    );

    if (isMimeValid && isExtValid) {
      return cb(null, true);
    } else {
      return cb(new Error("Only PDF and Images are allowed"), false);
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