import AdminLayout from "../../components/admin/AdminLayout";
import { useEffect, useState } from "react";
import { FiClock, FiCheckCircle } from "react-icons/fi";
import adminApi from "../../services/adminApi";
import AdminSidebar from "../../components/admin/AdminSidebar";
const AdminDashboard = () => {

  console.log("ADMIN DASHBOARD OPEN");
  const [pendingCount, setPendingCount] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);

  const fetchStats = async () => {
    try {
      const pending = await adminApi.get("/admin/campaigns/pending");
      const approved = await adminApi.get("/campaigns/all");

      setPendingCount(pending.data.length);
      setApprovedCount(approved.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    
    <AdminLayout>

<div>

  {/* TITLE */}
  <h2 className="text-2xl font-semibold text-gray-800 mb-6">
    Dashboard Overview
  </h2>

  {/* CARDS */}
  <div className="grid md:grid-cols-2 gap-6">

    {/* PENDING */}
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition flex justify-between items-center">

      {/* LEFT */}
      <div>
        <p className="text-sm text-gray-500">
          Pending Campaigns
        </p>

        <h3 className="text-4xl font-bold text-gray-800 mt-2">
          {pendingCount}
        </h3>

        <div className="mt-3 text-xs text-yellow-600 font-medium">
          Needs approval
        </div>
      </div>

      {/* ICON */}
      <div className="w-14 h-14 rounded-full bg-yellow-100 flex items-center justify-center">
        <FiClock className="text-yellow-600 text-xl" />
      </div>

    </div>

    {/* APPROVED */}
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition flex justify-between items-center">

      {/* LEFT */}
      <div>
        <p className="text-sm text-gray-500">
          Approved Campaigns
        </p>

        <h3 className="text-4xl font-bold text-gray-800 mt-2">
          {approvedCount}
        </h3>

        <div className="mt-3 text-xs text-green-600 font-medium">
          Active campaigns
        </div>
      </div>

      {/* ICON */}
      <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
        <FiCheckCircle className="text-green-600 text-xl" />
      </div>

    </div>

  </div>

</div>
    </AdminLayout>
  );
};

export default AdminDashboard;