import Sidebar from "../../components/Sidebar";

const CreatorDashboard = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">
          Creator Dashboard
        </h1>

        <p>Welcome! Create and manage your campaigns here.</p>
      </div>
    </div>
  );
};

export default CreatorDashboard;