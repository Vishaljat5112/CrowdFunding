import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useRef, useEffect } from "react";

const AdminNavbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef();

  useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target)
    ) {
      setOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
   <div className="flex justify-between items-center bg-white px-6 py-4 shadow-sm border-b sticky top-0 z-30">

  {/* LEFT */}
  <div className="flex items-center gap-3">

    {/* MOBILE MENU */}
    <button
      className="md:hidden text-xl text-gray-600 hover:text-black transition"
      onClick={toggleSidebar}
    >
      ☰
    </button>

    <h2 className="text-lg font-semibold text-gray-800">
      Welcome Admin 👋
    </h2>
  </div>

  {/* RIGHT */}
  <div ref={dropdownRef}   className="relative">

    {/* PROFILE */}
    <button
      onClick={() => setOpen(!open)}
      className="w-10 h-10 rounded-full bg-[#8B2C4A] text-white flex items-center justify-center shadow-md hover:scale-105 transition"
    >
      A
    </button>

    {/* DROPDOWN */}
    {open && (
      <div className="absolute right-0 mt-3 w-40 bg-white rounded-xl shadow-lg border overflow-hidden animate-fadeIn">

        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-3 text-sm hover:bg-gray-100 text-red-500"
        >
          Logout
        </button>

      </div>
    )}
  </div>
</div>
  );
};

export default AdminNavbar;