import { useState } from "react";
import api from "../../services/userApi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/authSlice";
import  signup from "../../assets/sign-up.png";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";


const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name is required";
    else if (form.name.length < 3) err.name = "Min 3 characters";
    else if (form.name.length > 20) err.name = "Max 20 characters";

    if (!form.email) err.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Enter valid email";

    if (!form.phone) err.phone = "Mobile required";
    else if (!/^\d{10}$/.test(form.phone))
      err.phone = "Enter valid 10-digit number";

    if (!form.password) err.password = "Password required";
    else if (form.password.length < 8)
      err.password = "Min 8 characters";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      return setErrors(validationErrors);
    }

    try {
      const res = await api.post("/auth/register", form);
      dispatch(loginSuccess(res.data));
      navigate("/");
    } catch (err) {
      setErrors({ email: "Email already exists" });
    }
  };

  return (
    <>
    <Navbar/>
  <div className="min-h-screen flex items-center justify-center  px-4">

    {/* CARD */}
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden relative">

      {/* CLOSE */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl z-10"
      >
        ✕
      </button>

      {/* LEFT */}
      <div className="md:w-1/2 bg-[#a94463] text-white flex flex-col items-center justify-center p-8 md:p-10 text-center">


                    <div className="p-6 rounded-2xl">
                      <img src={signup} 
                      alt="signup image" 
                      className="w-full max-w-md rounded-lg
                      "/>
                    </div>

        <h2 className="text-xl md:text-2xl font-semibold">
          Join CrowdFunding
        </h2>

        <p className="text-sm mt-2 text-white/80">
          Start your journey and create impact
        </p>

      </div>

      {/* RIGHT */}
      <div className="md:w-1/2 p-6 md:p-8">

        <p className="text-center text-gray-500 text-sm mb-6">
          Sign up & manage fundraisers, donations & more
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* NAME */}
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full name"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
              focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A]"
              onChange={handleChange}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
              focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A]"
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* PHONE */}
          <div>
            <input
              type="text"
              name="phone"
              placeholder="Mobile number"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
              focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A]"
              onChange={handleChange}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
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
            Sign up
          </button>

        </form>

        {/* LOGIN */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Already signed up?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#8B2C4A] cursor-pointer font-medium hover:underline"
          >
            Login
          </span>
        </div>

      </div>
    </div>
  </div>
  <Footer/>
  </>
);
};

export default Register;