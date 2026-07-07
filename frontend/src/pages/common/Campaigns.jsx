import { useEffect, useState } from "react";
import userApi from "../../services/userApi";
import CampaignCard from "../../components/CampaignCard";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  const fetchCampaigns = async () => {
    try {
      const res = await userApi.get("/campaigns/all");
        console.log("API DATA ", res.data); //check data
      setCampaigns(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* NAVBAR OUTSIDE */}
      <Navbar />

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-2xl font-semibold text-gray-800 mb-8">
          Active Campaigns
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Campaigns;