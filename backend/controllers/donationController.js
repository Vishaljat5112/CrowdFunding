import db from "../config/db.js";
import Razorpay from "razorpay";
import crypto from "crypto";


const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});




export const createOrder = async (req, res) =>{
  const {amount} = req.body;

  console.log("TYPE:", typeof amount);
  console.log("AMOUNT:", amount);

  try{

    console.log("BODY:", req.body);
    console.log("KEY:", process.env.RAZORPAY_KEY_ID);

    const options = {
      amount: amount , 
      currency: "INR",

    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  }catch (err) {
  
    console.log("ERROR CREATE ORDER:", err); 
    res.status(500).json({message: "Order creation failed"});
  }
};




export const verifyPayment = async (req, res) => {

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  try {

    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_SECRET
      )
      .update(body.toString())
      .digest("hex");

    const isAuthentic =
      expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      return res.status(400).json({
        success: false,
        message: "Invalid signature",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Payment Verified",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Verification failed",
    });
  }
};
