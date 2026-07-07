import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/userApi";
import Navbar from "./Navbar";
import Footer from "./Footer";

const CampaignDetails = () => {
  const { slug } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState(500);

  const handlePayment = async () => {
    try {
      // FIX 1: Send amount in paise (multiply by 100)
      const { data } = await api.post("/donation/create-order", {
        amount: amount * 100,
      });

      console.log("ORDER:", data);

      if (!window.Razorpay) {
        alert("Razorpay SDK failed to load");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: "Crowdfunding App",
        description: "Donation Payment",
        order_id: data.id,

        handler: async function (response) {
          console.log("PAYMENT SUCCESS:", response);

          const verifyRes = await api.post("/donation/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            // FIX 2: Use _id for MongoDB or id for SQL — adjust as per your DB
            campaignId: campaign._id || campaign.id,
            amount,
          });
          
          console.log("VERIFY RESPONSE:", verifyRes.data);
          alert("Payment Successful");
        },

        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999",
        },

        theme: {
          color: "#8B2C4A",
        },
      };

      const razor = new window.Razorpay(options);

      razor.on("payment.failed", function (response) {
        console.log("PAYMENT FAILED:", response.error);
        alert(response.error.description);
      });

      razor.open();
      setShowModal(false);
    } catch (err) {
      console.log("PAYMENT ERROR:", err);
      alert("Something went wrong");
    }
  };

  useEffect(() => {
    fetchCampaign();
  }, [slug]);

  const fetchCampaign = async () => {
    try {
      const res = await api.get(`/campaigns/${slug}`);
      console.log("DETAIL DATA:", res.data);
      const data = Array.isArray(res.data) ? res.data[0] : res.data;
      setCampaign(data);
    } catch (err) {
      console.log("ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="p-10 text-center">Loading...</p>;
  if (!campaign) return <p className="p-10 text-center">Campaign not found</p>;

  const progress =
    campaign.goal_amount > 0
      ? Math.min((campaign.collected_amount / campaign.goal_amount) * 100, 100)
      : 0;

  return (
    <>
      <Navbar />

      {/* Donation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-[400px] relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-gray-500"
            >
              ✖
            </button>

            <h2 className="text-lg font-semibold mb-4">Make a donation</h2>

            {/* FIX 3: Quick amount buttons now update state */}
            <div className="flex gap-2 mb-3">
              {[500, 1000, 2000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt)}
                  className={`flex-1 border rounded-full py-1 text-sm transition ${
                    amount === amt
                      ? "bg-[#8B2C4A] text-white border-[#8B2C4A]"
                      : "hover:bg-gray-100"
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full border p-2 rounded mb-4"
              placeholder="Enter amount"
              min={1}
            />

            <button
              onClick={handlePayment}
              className="bg-[#8B2C4A] text-white w-full py-2 rounded"
            >
              Pay ₹{amount}
            </button>
          </div>
        </div>
      )}

      <div className="bg-[#F4F6F9] min-h-screen py-10 px-4 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

          {/* LEFT SIDE */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-6">
            <img
              src={
                campaign.image
                  ? `http://localhost:5000/${campaign.image}`
                  : "https://via.placeholder.com/600x300"
              }
              alt="campaign"
              className="w-full h-80 object-cover rounded-xl"
            />

            <h2 className="text-2xl font-semibold text-gray-800 mt-5">
              {campaign.title}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Created by {campaign.creator_name || "User"}
            </p>

            <p className="mt-6 text-gray-700 leading-relaxed whitespace-pre-line">
              {campaign.description}
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-24">
            <h3 className="text-2xl font-bold text-gray-800">
              ₹{campaign.collected_amount || 0}
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              raised of ₹{campaign.goal_amount}
            </p>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-[#8B2C4A] text-white px-6 py-2 rounded-full w-full"
            >
              Donate
            </button>

            <div className="mt-4 text-xs text-gray-500 space-y-1">
              <p>✔ Secure payments</p>
              <p>✔ 100% transparency</p>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default CampaignDetails;