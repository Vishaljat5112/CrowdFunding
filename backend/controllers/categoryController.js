import db from "../config/db.js";

// CREATE CATEGORY
export const createCategory = (req, res) => {
  const { name } = req.body;
  const image = req.file?.path; // 👈 NEW

  // VALIDATION
  if (!name) {
    return res.status(400).json({ message: "Category name required" });
  }

  if (name.length < 5) {
    return res.status(400).json({ message: "Minimum 5 characters required" });
  }

  if (!/^[A-Za-z ]+$/.test(name)) {
    return res.status(400).json({ message: "Only alphabets allowed" });
  }

  if (!image) {
    return res.status(400).json({ message: "Category image required" });
  }

  const sql = "INSERT INTO categories (name, image) VALUES (?, ?)";

  db.query(sql, [name, image], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Category already exists" });
      }
      return res.status(500).json(err);
    }

    res.status(201).json({
      message: "Category created",
      categoryId: result.insertId
    });
  });
};


// GET ALL CATEGORIES
export const getCategories = (req, res) => {
  const sql = "SELECT * FROM categories ORDER BY id ASC";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

// GET SINGLE CATEGORY
export const getCategoryById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM categories WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json(result[0]);
  });
};

// UPDATE CATEGORY
export const updateCategory = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  console.log("ID:", id);
  console.log("Name:", name);

  if (!name) {
    return res.status(400).json({ message: "Category name required" });
  }

  if (name.length < 5) {
    return res.status(400).json({ message: "Minimum 5 characters required" });
  }

  if (!/^[A-Za-z ]+$/.test(name)) {
    return res.status(400).json({ message: "Only alphabets allowed" });
  }

  const sql = "UPDATE categories SET name = ? WHERE id = ?";

  db.query(sql, [name, parseInt(id)], (err, result) => {
    if (err) {
      console.error("Update Category Error:", err);

      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Category already exists" });
      }

      return res.status(500).json({ message: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Category updated successfully" });
  });
};

// DELETE CATEGORY
export const deleteCategory = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM categories WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Category deleted" });
  });
};