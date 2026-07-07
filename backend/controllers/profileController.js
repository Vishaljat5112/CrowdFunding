import  db  from "../config/db.js";

export const getMyProfile = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, name, email, phone
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(result[0]);
  });
};


export const updateProfile = (req, res) => {
  const userId = req.user.id;

  const { name, email, phone } = req.body;

  const sql = `
    UPDATE users
    SET name = ?, email = ?, phone = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [name, email, phone, userId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Profile updated successfully",
      });
    }
  );
};