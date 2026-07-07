import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import userApi from "../../services/userApi";
import Navbar from "../../components/Navbar";
import Sidebar from "./Sidebar";
import Footer from "../../components/Footer";

const MyCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  const navigate = useNavigate();

  // FETCH USER CAMPAIGNS
  const fetchCampaigns = async () => {
    try {
      const res = await userApi.get("/campaigns/my-campaigns");

      setCampaigns(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  return (
    <>
    <Navbar/>
     <div className="flex">

    <Sidebar />
   
    <div className="min-h-screen bg-[#FFF8FA] p-6">
         
      {/* Heading */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-[#8B2C4A]">
          My Campaigns
        </h1>

        <p className="text-gray-600 mt-2">
          Manage all your fundraising campaigns here.
        </p>

      </div>

      {/* Empty State */}
      {campaigns.length === 0 ? (

        <div className="bg-white rounded-3xl shadow-md p-10 text-center">

          <h2 className="text-2xl font-semibold text-gray-700">
            No Campaigns Found
          </h2>

          <p className="text-gray-500 mt-2">
            Start your first fundraiser campaign.
          </p>

        </div>

      ) : (

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

          {campaigns.map((campaign) => (

            <div
              key={campaign.id}
              onClick={() =>
                navigate(`/campaign/${campaign.slug}`)
              }
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
            >

              {/* Campaign Image */}
              <img
                src={`http://localhost:5000/${campaign.image}`}
                alt={campaign.title}
                className="w-full h-52 object-cover"
              />

              {/* Content */}
              <div className="p-5">

                {/* Status */}
                <div className="mb-3">

                  <span
                    className={`
                      px-3 py-1 rounded-full text-sm font-medium

                      ${
                        campaign.status === "approved"
                          ? "bg-green-100 text-green-700"

                          : campaign.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"

                          : "bg-red-100 text-red-700"
                      }
                    `}
                  >
                    {campaign.status}
                  </span>

                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-800 line-clamp-2">
                  {campaign.title}
                </h2>

                {/* Description */}
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                  {campaign.description}
                </p>

                {/* Amount Section */}
                <div className="mt-5 space-y-2">

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Goal Amount
                    </span>

                    <span className="font-semibold text-gray-700">
                      ₹{campaign.goal_amount}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Raised
                    </span>

                    <span className="font-semibold text-[#8B2C4A]">
                      ₹{campaign.collected_amount}
                    </span>
                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
    </div>
      <Footer/>
     </>
  );
};

export default MyCampaigns;