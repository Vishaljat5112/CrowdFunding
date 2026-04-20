import { Link, useLocation } from "react-router-dom";

const AdminSidebar = ({ open }) => {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Pending Campaigns", path: "/admin/pending" },
    { name: "Approved Campaigns", path: "/admin/approved" },
    { name: "Category", path: "/admin/category" },
  ];

  return (
   <div
  className={`bg-gradient-to-b from-[#8B2C4A] to-[#5E1F33] text-white w-64 h-screen fixed top-0 left-0 p-6 z-50
  ${open ? "translate-x-0" : "-translate-x-full"} 
  md:translate-x-0 transition-transform duration-300`}
>

  {/* TITLE */}
  <h2 className="text-xl font-bold mb-10 tracking-wide">
    Admin Panel
  </h2>

  {/* MENU */}
  <ul className="space-y-3">
    {menu.map((item) => {
      const isActive = location.pathname === item.path;

      return (
        <li key={item.name}>
          <Link
            to={item.path}
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition
              ${
                isActive
                  ? "bg-white text-[#8B2C4A] shadow-md"
                  : "hover:bg-white/10"
              }
            `}
          >
            {item.name}
          </Link>
        </li>
      );
    })}
  </ul>
</div>
  );
};

export default AdminSidebar;