import { useNavigate } from "react-router-dom";

const CampaignCard = ({ campaign }) => {

  const navigate = useNavigate();

  const percent = campaign.goal_amount
    ? Math.min(
        Math.round((campaign.collected_amount / campaign.goal_amount) * 100),
        100
      )
    : 0;

  return (
    <div onClick={() => navigate(`/campaign/${campaign.slug}`)} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-1">

      {/* IMAGE */}
      <div className="relative">

        <img
          src={`http://localhost:5000/${campaign.image}`}
          alt="campaign"
          className="w-full h-52 object-cover"
        />

        {/* CATEGORY TAG (top left) */}
        <span className="absolute top-3 left-3 bg-white text-xs px-3 py-1 rounded-full shadow text-[#8B2C4A] font-medium">
          {campaign.category_name || "General"}
        </span>

      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-3">

        {/* TITLE */}
        <h3 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2">
          {campaign.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-xs text-gray-500 line-clamp-2">
          {campaign.description}
        </p>

        {/* RAISED + GOAL */}
        <div className="flex justify-between text-xs mt-2">
          <p className="text-[#8B2C4A] font-semibold">
            Raised: ₹{campaign.collected_amount || 0}
          </p>
          <p className="text-gray-500">
            Goal: ₹{campaign.goal_amount}
          </p>
        </div>

        {/* PROGRESS BAR */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full"
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        {/* BOTTOM */}
        <div className="flex justify-between items-center pt-2">

          {/* CREATOR */}
          {/* <p className="text-xs text-gray-500">
            Created by{" "}
            <span className="text-gray-700 font-medium">
              {campaign.creator_name || "User"}
            </span>
          </p> */}
          <button  onClick={() => navigate(`/campaign/${campaign.slug}`)}  className="bg-[#8B2C4A] text-white px-6 py-2 rounded-full hover:opacity-90 transition">
            Donate
          </button>

          {/* SUPPORTERS (static for now) */}
          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
            {Math.floor(Math.random() * 500 + 50)} supporters
          </span>

        </div>

      </div>
    </div>
  );
};

export default CampaignCard;