import db from "../config/db.js";

// CREATE CAMPAIGN
export const createCampaign = (req, res) => {
  try {
    const {
      title,
      mobile,
      city,
      goal_amount,
      category_id,
      description,
      deadline
    } = req.body;

    const user_id = req.user.id;

    // multer fields
    const documentFile = req.files?.document?.[0];
    const imageFile = req.files?.image?.[0];

    // EMPTY CHECK
    if (
      !title ||
      !mobile ||
      !city ||
      !goal_amount ||
      !category_id ||
      !description ||
      !deadline ||
      !documentFile ||
      !imageFile
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // NAME (3–20 alphabets)
   const titleRegex = /^[A-Za-z0-9 ,.()-]{10,150}$/;
    if (!titleRegex.test(title)) {
      return res.status(400).json({ message: "Title must be between 10 to 150 characters." });
    }

    // MOBILE
    const mobileRegex = /^[1-9][0-9]{9}$/;
    if (!mobileRegex.test(mobile)) {
      return res.status(400).json({ message: "Invalid mobile number" });
    }

    // CITY
    const cityRegex = /^[A-Za-z ]{3,15}$/;
    if (!cityRegex.test(city)) {
      return res.status(400).json({ message: "Invalid city" });
    }

    // GOAL
    if (goal_amount < 50000 || goal_amount > 50000000) {
      return res.status(400).json({ message: "Goal must be between 50k and 5Cr" });
    }

    // DESCRIPTION
    if (description.length < 15 || description.length > 250) {
      return res.status(400).json({ message: "Description must be 15–250 characters" });
    }

    // DEADLINE
    const today = new Date();
    const selectedDate = new Date(deadline);

    const minDate = new Date();
    minDate.setDate(today.getDate() + 90);

    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 548);

    if (selectedDate < minDate || selectedDate > maxDate) {
      return res.status(400).json({
        message: "Deadline must be between 90 days and 1.5 years"
      });
    }

    // FILE VALIDATION
    if (
      !documentFile.originalname.toLowerCase().endsWith(".pdf")
    ) {
      return res.status(400).json({ message: "Only PDF allowed for document" });
    }

    if (
      !imageFile.originalname.toLowerCase().match(/\.(jpg|jpeg|png)$/)
    ) {
      return res.status(400).json({ message: "Only image allowed (jpg/png)" });
    }

    const document = documentFile.path;
    const image = imageFile.path;

    const sql = `
      INSERT INTO campaigns
      (title, mobile, city, goal_amount, document, image, category_id, creator_id, description, deadline, status, collected_amount)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0)
    `;

    db.query(
      sql,
      [
        title,
        mobile,
        city,
        goal_amount,
        document,
        image,
        category_id,
        user_id,
        description,
        deadline
      ],
      (err, result) => {
        if (err) return res.status(500).json(err);

        res.status(201).json({
          message: "Campaign created successfully",
          campaignId: result.insertId
        });
      }
    );

  } catch (error) {
    res.status(500).json(error);
  }
};

export const getApprovedCampaigns = (req, res) => {
  const sql = `
    SELECT 
      c.*, 
      cat.name AS category_name
    FROM campaigns c
    LEFT JOIN categories cat
    ON c.category_id = cat.id
    WHERE c.status = 'approved'
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};