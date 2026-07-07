import { useEffect, useState, useRef } from "react";
import api from "../../services/userApi";
import search from "../../assets/search.svg";

const HomeCategories = () => {
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const dropdownRef = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const mainCategories = categories.slice(0, 3);
  const otherCategories = categories.slice(3);

  //  backend image base URL
  const BASE_URL = "http://localhost:5000/";

  return (
    <div className="mt-16 text-center">

      {/* HEADING */}
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
        Start a Fundraiser for Any Cause You Care About
      </h1>

      {/* SUBTEXT */}
      <p className="mt-3 text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
        Join thousands who have successfully raised funds for medical
        emergencies, memorials, education, and other important causes on
        India's most trusted platform.
      </p>

      {/* SEARCH */}
      <div className="flex justify-center mt-8 mb-10">
        <div className="flex items-center w-full max-w-3xl border border-gray-200 rounded-full overflow-hidden bg-white shadow-sm">

          <input
            type="text"
            placeholder="Search by fundraiser name, title, location, cause or other keywords"
            className="flex-1 px-6 py-4 outline-none text-sm text-gray-600"
          />

            {/* bg-[#8B2C4A] */}
          <button className=" w-12 h-12 flex items-center justify-center rounded-full mr-2">
  <img
    src={search}
    alt="search"
    className="w-5 h-5 object-contain"
  />
</button>

        </div>
      </div>

      {/* CATEGORY CARDS */}
      <div className="flex justify-center gap-6 flex-wrap">

        {/*  MAIN */}
        {mainCategories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              setOpen(false);
            }}
            className={`flex items-center gap-3 px-7 py-5 rounded-2xl cursor-pointer 
            transition-transform duration-300 hover:scale-105

            ${
              selectedCategory === cat.id
                ? "bg-[#FDF2F5] border border-[#8B2C4A]"
                : "bg-[#F9F9F9] border border-gray-200 hover:shadow-md"
            }`}
          >
            {/* IMAGE WITH MAROON BG bg-[#8B2C4A] */}
            <div className="w-11 h-11  rounded-full flex items-center justify-center shadow">
              <img
                src={BASE_URL + cat.image}
                alt={cat.name}
                className="w-6 h-6 object-contain"
              />
            </div>

            <span className="text-sm font-semibold text-gray-800">
              {cat.name}
            </span>
          </div>
        ))}

        {/* OTHERS (UNCHANGED) */}
        <div ref={dropdownRef} className="relative">

          <div
            onClick={() => {
              setSelectedCategory("others");
              setOpen(!open);
            }}
            className={`flex items-center gap-3 px-7 py-5 rounded-2xl cursor-pointer 
            transition-transform duration-300 hover:scale-105

            ${
              selectedCategory === "others"
                ? "bg-[#FDF2F5] border border-[#8B2C4A]"
                : "bg-[#F9F9F9] border border-gray-200 hover:shadow-md"
            }`}
          >

            {/* bg-[#8B2C4A] */}
            <div className="w-11 h-11  text-black text-lg font-bold flex items-center justify-center rounded-full shadow">
              ⋯
            </div>

            <div className="leading-tight text-left">
              <p className="text-sm font-semibold text-gray-800">Others</p>
              <p className="text-xs text-gray-500">View all categories</p>
            </div>
          </div>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute mt-3 w-60 bg-white border border-gray-200 rounded-2xl shadow-xl p-2 z-50 max-h-64 overflow-y-auto">

              {otherCategories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition

                  ${
                    selectedCategory === cat.id
                      ? "bg-[#FDF2F5]"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {/*  IMAGE WITH MAROON BG bg-[#8B2C4A]*/}
                  <div className="w-8 h-8  rounded-full flex items-center justify-center">
                    <img
                      src={BASE_URL + cat.image}
                      alt={cat.name}
                      className="w-4 h-4 object-contain"
                    />
                  </div>

                  <span className="text-sm text-gray-700">
                    {cat.name}
                  </span>
                </div>
              ))}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default HomeCategories;