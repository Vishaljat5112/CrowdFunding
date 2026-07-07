import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderHeart,
  HandCoins,
  User,
  Menu,
  X,
} from "lucide-react";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "My Campaigns",
      path: "/my-campaigns",
      icon: <FolderHeart size={20} />,
    },
    {
      name: "My Donations",
      path: "/my-donations",
      icon: <HandCoins size={20} />,
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: <User size={20} />,
    },
  ];

  return (
    <>
      {/* Mobile Topbar */}
      <div className="lg:hidden flex items-center justify-between bg-gradient-to-r from-[#8B2C4A] to-[#A13C5E] text-white px-4 py-4 shadow-md">
        <h2 className="text-xl font-bold">User Panel</h2>

        <button onClick={() => setOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 z-50 h-screen w-65
          bg-[#FDF4F6] border-r border-pink-100 shadow-md
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:block
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-pink-100 bg-[#F9E9EE]">
          <h2 className="text-2xl font-bold text-[#8B2C4A]">
            User Panel
          </h2>

          {/* Close Button Mobile */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setOpen(false)}
          >
            <X size={26} />
          </button>
        </div>

        {/* Links */}
        <div className="mt-6 px-4">
          <ul className="space-y-3">

            {menuItems.map((item) => {
              const active = location.pathname === item.path;

              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl
                      font-medium transition-all duration-200
                      
                      ${
                        active
                          ? "bg-[#8B2C4A] text-white shadow-md shadow-pink-200"
                          : "text-gray-700 hover:bg-pink-50 hover:text-[#8B2C4A] hover:bg-[#F7E4EA]"
                      }
                    `}
                  >
                    {item.icon}
                    {item.name}
                  </Link>
                </li>
              );
            })}

          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;