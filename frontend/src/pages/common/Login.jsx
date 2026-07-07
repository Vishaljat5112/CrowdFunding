import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/authSlice";
import api from "../../services/userApi";
import { useNavigate } from "react-router-dom";
import login from "../../assets/login.png";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      return setErrors(newErrors);
    }

    try {
      const res = await api.post("/auth/login", form);

      
      dispatch(loginSuccess(res.data.user));

      if (res.data.role === "creator") navigate("/creator");
      else navigate("/");
    } catch (err) {
  const message = err.response?.data?.message?.toLowerCase();

  if (message?.includes("email")) {
    setErrors({ email: "Email not found" });

  } else if (message?.includes("password") || message?.includes("credential")) {
    setErrors({ password: "Incorrect password" });

  } else {
    setErrors({ email: "Something went wrong" });
  }
}
  };

  return (
    <> 
    <Navbar/>
  <div className="min-h-screen flex items-center justify-center  px-4">

    {/* CARD */}
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden relative">

      {/* CLOSE BUTTON */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl z-10"
      >
        ✕
      </button>

      {/* LEFT SIDE */}
      <div className="md:w-1/2 bg-[#a94463] text-white flex flex-col items-center justify-center p-8 md:p-10 text-center">

           <div className=" p-6 rounded-2xl ">
                      <img
                        src={login}
                        alt="login image"
                        className="w-full max-w-md rounded-lg"
                      />
                    </div>
        <h2 className="text-xl md:text-2xl font-semibold">
          Welcome to CrowdFunding
        </h2>

        <p className="text-sm mt-2 text-white/80">
          India’s largest crowdfunding site
        </p>

      </div>

      {/* RIGHT SIDE */}
      <div className="md:w-1/2 p-6 md:p-8">

        {/* GOOGLE LOGIN */}
        <p className="text-center text-gray-500 text-sm mb-3">
          Quickly login using
        </p>

        {/* <button className="w-full bg-red-500 text-white py-2.5 rounded-full mb-4 hover:opacity-90 transition">
          Google
        </button>

        <div className="text-center text-gray-400 text-sm mb-4">or</div> */}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* EMAIL */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
              focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A]"
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
              focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A]"
              onChange={handleChange}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#8B2C4A] text-white py-2.5 rounded-full mt-2 hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        {/* SIGNUP */}
        <div className="mt-6 text-center text-sm text-gray-500">
          New to CrowdFunding?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-[#8B2C4A] cursor-pointer font-medium hover:underline"
          >
            Sign up
          </span>
        </div>

      </div>
    </div>
  </div>
              <Footer/>
  </>
);
};

export default Login;