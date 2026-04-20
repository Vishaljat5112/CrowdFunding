import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

const AdminLayout = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
  <div className="flex min-h-screen bg-[#F4F6F9]">

  {/* SIDEBAR */}
  <AdminSidebar open={open} setOpen={setOpen} />

  {/* OVERLAY */}
  {open && (
    <div
      className="fixed inset-0 bg-black/30 z-40 md:hidden"
      onClick={() => setOpen(false)}
    />
  )}

  {/* RIGHT SIDE */}
  <div className="flex-1 md:ml-64 flex flex-col min-h-screen">

    {/* NAVBAR */}
    <AdminNavbar toggleSidebar={() => setOpen(!open)} />

    {/* CONTENT */}
    <main className="flex-1 p-6">

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[calc(100vh-100px)]">
        {children}
      </div>

    </main>

  </div>
</div>
  );
};

export default AdminLayout;