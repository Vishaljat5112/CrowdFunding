import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { useRef, useEffect, useState } from "react";
import userApi from "../services/userApi";

const Navbar = () => {
  

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); 
  const user = useSelector((state) => state.auth.user);

  const [open, setOpen] = useState(false); // dropdown
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu

  const dropdownRef = useRef();


  const handleLogout = async () => {
  try {
    await userApi.post("/auth/logout"); // API call

    dispatch(logout()); // redux clear
    navigate("/");
  } catch (err) {
    console.log(err);
  }
};

  const handleNav = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // outside click close (dropdown)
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
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Donate", path: "/campaigns" },
    { name: "Pricing", path: "/pricingpage" },
    { name: "Code of Practice", path: "/code-of-practice" },
    { name: "Contact us", path: "/contact-us" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        {/* LEFT */}
        <h1
          onClick={() => handleNav("/")}
          className="text-xl font-semibold text-[#8B2C4A] cursor-pointer"
        >
          CrowdFunding
        </h1>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;

            return (
              <button
                key={link.name}
                onClick={() => handleNav(link.path)}
                className={`px-3 py-2 rounded transition
                  ${
                    isActive
                      ? "bg-[#8B2C4A] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE (desktop only) */}
        <div className="hidden md:flex items-center gap-4 relative">

          {/* CTA */}
          <button
            onClick={() => {
              if (!user) navigate("/login");
              else navigate("/Creator/create");
            }}
            className="bg-[#8B2C4A] text-white px-5 py-2 rounded-full text-sm font-medium hover:opacity-90"
          >
            Start a fundraiser
          </button>

          {/* PROFILE */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700"
            >
              {/* <h1>Welcome, {user?.name}</h1> */}
             {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </button>

            {/* DROPDOWN */}
            {open && (
              <div className="absolute right-0 mt-3 w-48 bg-white rounded-md shadow-lg border border-gray-200">

                {!user ? (
                  <>
                    <button
                      onClick={() => {
                        navigate("/login");
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Login
                    </button>

                    <button
                      onClick={() => {
                        navigate("/register");
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Signup
                    </button>
                  </>
                ) : (
                  <>


                  <button
                      onClick={() => {
                        navigate("/profile");
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        navigate("/dashboard");
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      My Dashboard
                    </button>

                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* HAMBURGER */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

    {/* MOBILE MENU */}
{menuOpen && (
  <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3">

    {/* PROFILE HEADER */}
    <div className="flex items-center gap-3 mb-3">
      <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
        V
      </div>
      <span className="text-sm text-gray-600">
        {user ? "Welcome Back" : "Guest"}
      </span>
    </div>

    {/* NAV LINKS */}
    {navLinks.map((link) => {
      const isActive = location.pathname === link.path;

      return (
        <button
          key={link.name}
          onClick={() => {
            handleNav(link.path);
            setMenuOpen(false);
          }}
          className={`block w-full text-left px-3 py-2 rounded transition
            ${
              isActive
                ? "bg-[#8B2C4A] text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
        >
          {link.name}
        </button>
      );
    })}

    {/* CTA */}
    <button
      onClick={() => {
        if (!user) navigate("/login");
        else navigate("/Creator/create");
        setMenuOpen(false);
      }}
      className="w-full bg-[#8B2C4A] text-white py-2 rounded-full mt-2"
    >
      Start a fundraiser
    </button>

    {/* AUTH SECTION */}
    <div className="border-t pt-3 mt-3 space-y-2">

      {!user ? (
        <>
          <button
            onClick={() => {
              navigate("/login");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded text-gray-700 hover:bg-gray-100"
          >
            Login
          </button>

          <button
            onClick={() => {
              navigate("/register");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded text-gray-700 hover:bg-gray-100"
          >
            Signup
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => {
              navigate("/dashboard");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded text-gray-700 hover:bg-gray-100"
          >
            My Dashboard
          </button>

          <button
            onClick={() => {
              handleLogout();
              setMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded text-red-500 hover:bg-gray-100"
          >
            Logout
          </button>
        </>
      )}

    </div>

  </div>
)}
    </nav>
  );
};

export default Navbar;