import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white p-4 min-h-screen">

      <h2 className="text-lg font-bold mb-6">Creator Panel</h2>

      <ul className="space-y-3">
        <li>
          <Link to="/creator" className="block hover:text-yellow-300">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/creator/create" className="block hover:text-yellow-300">
            Create Campaign
          </Link>
        </li>
      </ul>

    </div>
  );
};

export default Sidebar;