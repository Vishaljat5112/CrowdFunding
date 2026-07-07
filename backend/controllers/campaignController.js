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

    //  SLUG GENERATE
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");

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
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // TITLE VALIDATION
    const titleRegex = /^[A-Za-z0-9 ,.()-]{10,150}$/;

    if (!titleRegex.test(title)) {
      return res.status(400).json({
        message: "Title must be between 10 to 150 characters."
      });
    }

    // MOBILE VALIDATION
    const mobileRegex = /^[1-9][0-9]{9}$/;

    if (!mobileRegex.test(mobile)) {
      return res.status(400).json({
        message: "Invalid mobile number"
      });
    }

    // CITY VALIDATION
    const cityRegex = /^[A-Za-z ]{3,15}$/;

    if (!cityRegex.test(city)) {
      return res.status(400).json({
        message: "Invalid city"
      });
    }

    // GOAL VALIDATION
    if (goal_amount < 50000 || goal_amount > 50000000) {
      return res.status(400).json({
        message: "Goal must be between 50k and 5Cr"
      });
    }

    // DESCRIPTION VALIDATION
    if (description.length < 15 || description.length > 250) {
      return res.status(400).json({
        message: "Description must be 15–250 characters"
      });
    }

    // DEADLINE VALIDATION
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

    // IMAGE VALIDATION
    if (
      !imageFile.originalname
        .toLowerCase()
        .match(/\.(jpg|jpeg|png)$/)
    ) {
      return res.status(400).json({
        message: "Only image allowed (jpg/png)"
      });
    }

    const document = documentFile.path;
    const image = imageFile.path;

    //  INSERT QUERY WITH SLUG
    const sql = `
      INSERT INTO campaigns
      (
        title,
        slug,
        mobile,
        city,
        goal_amount,
        document,
        image,
        category_id,
        creator_id,
        description,
        deadline,
        status,
        collected_amount
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0)
    `;

    db.query(
      sql,
      [
        title,
        slug,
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
        if (err) {
          console.log(err);
          return res.status(500).json(err);
        }

        res.status(201).json({
          message: "Campaign created successfully",
          campaignId: result.insertId,
          slug,
        });
      }
    );

  } catch (error) {
    console.log(error);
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
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server Error" });
    }

    res.json(result);
  });
};


// get single campaign by slug 
export const getSingleCampaign = (req, res) => {
  const { slug } = req.params;

  db.query(
    "SELECT * FROM campaigns WHERE slug = ?",
    [slug],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({ message: "Campaign not found" });
      }

      res.json(result[0]); 
    }
  );
};


//get my campaign

export const getMyCampaigns=(req, res) =>{
  const userId = req.user.id;

  const sql = `
  SELECT *
  FROM campaigns
  WHERE creator_id = ?
  ORDER BY id DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if(err){
      return res.status(500).json(err);
    }
    res.json(result);
  });
};