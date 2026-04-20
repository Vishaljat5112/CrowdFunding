import { useEffect, useState } from "react";
import adminApi from "../../services/adminApi";
import AdminLayout from "../../components/admin/AdminLayout";

const ApprovedCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  const fetchApproved = async () => {
    try {
      const res = await adminApi.get("/campaigns"); // approved API
      setCampaigns(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchApproved();
  }, []);

  return (
    <AdminLayout>
<div>

  {/* TITLE */}
  <h2 className="text-2xl font-semibold text-gray-800 mb-6">
    Approved Campaigns
  </h2>

  {/* LIST */}
  <div className="space-y-5">

    {campaigns.map((c) => (
      <div
        key={c.id}
        className="bg-gray-50 border border-gray-200 rounded-2xl p-6
        shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
      >

        {/* TOP */}
        <div className="flex justify-between items-start gap-4">

          <div className="flex-1">
            {/* BIG TITLE */}
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 leading-tight">
              {c.name}
            </h3>

            {/* DESC */}
            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
              {c.description}
            </p>
          </div>

          {/* STATUS */}
          <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium whitespace-nowrap">
            Approved
          </span>
        </div>

        {/* DIVIDER */}
        <div className="my-4 h-px bg-gray-200" />

        {/* FOOTER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          {/* LEFT INFO */}
          <div className="text-sm text-gray-600">
            Goal:{" "}
            <span className="font-semibold text-gray-800">
              ₹{Number(c.goal_amount).toLocaleString()}
            </span>
          </div>

          {/* RIGHT STATUS */}
          <div className="text-xs text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">
            Live Campaign
          </div>

        </div>

      </div>
    ))}

  </div>
</div>
    </AdminLayout>
  );
};

export default ApprovedCampaigns;