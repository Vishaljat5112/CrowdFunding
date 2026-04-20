import { useEffect, useState } from "react";
import adminApi from "../../services/adminApi";
import AdminLayout from "../../components/admin/AdminLayout";
const PendingCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  const fetchPending = async () => {
    try {
      const res = await adminApi.get("/admin/campaigns/pending");
      setCampaigns(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  // APPROVE
  const handleApprove = async (id) => {
    try {
      await adminApi.patch(`/admin/campaign/approve/${id}`);
      fetchPending(); //  refresh
    } catch (err) {
      console.log(err);
    }
  };

  // REJECT
  const handleReject = async (id) => {
    try {
      await adminApi.patch(`/admin/campaign/reject/${id}`);
      fetchPending();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout>
   <div>

  {/* TITLE */}
  <h2 className="text-2xl font-semibold text-gray-800 mb-6">
    Pending Campaigns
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
          <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-medium whitespace-nowrap">
            Pending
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
              ₹{c.goal_amount}
            </span>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3">

            <button
              onClick={() => handleApprove(c.id)}
              className="px-5 py-2 text-sm rounded-full bg-green-500 text-white
              hover:bg-green-600 shadow-sm hover:shadow-md transition"
            >
              Approve
            </button>

            <button
              onClick={() => handleReject(c.id)}
              className="px-5 py-2 text-sm rounded-full bg-red-500 text-white
              hover:bg-red-600 shadow-sm hover:shadow-md transition"
            >
              Reject
            </button>

          </div>

        </div>

      </div>
    ))}

  </div>
</div>
    </AdminLayout>
  );
};

export default PendingCampaigns;