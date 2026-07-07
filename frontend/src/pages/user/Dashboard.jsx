import Sidebar from "../user/Sidebar.jsx";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";

const Dashboard = () => {
  return (
    <>
    <Navbar/>
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 p-6 bg-[#FFF8FA]">
        <h1 className="text-2xl font-bold mb-4">
          Creator Dashboard
        </h1>

        <p>Welcome! Create and manage your campaigns here.</p>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Dashboard;