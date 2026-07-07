import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/adminApi";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/authSlice";

const AdminLogin = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err = {};

    if (!form.email) err.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Invalid email";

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

  const res = await api.post("/admin/login", form);
      console.log("LOGIN RESPONSE:", res.data);
dispatch(loginSuccess(res.data.user));
navigate("/admin/dashboard");
window.location.href = "/admin/dashboard";
  

} catch (err) {
  const message = err.response?.data?.message?.toLowerCase();

  if (message?.includes("email")) {
    setErrors({ email: "Email not found" });

  } else if (message?.includes("password") || message?.includes("credential")) {
    setErrors({ password: "Incorrect password" });

  } else {
    console.log(err);
    setErrors({ email: "Something went wrong" });
  }
}
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100">

  <div className="bg-white w-[380px] p-6 rounded-lg shadow-sm border">

    {/* TITLE */}
    <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">
      Admin Login
    </h2>

    <form onSubmit={handleSubmit} className="space-y-4">

      {/* EMAIL */}
      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border-b border-gray-300 py-2 outline-none focus:border-[#8B2C4A]"
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">
            {errors.email}
          </p>
        )}
      </div>

      {/* PASSWORD */}
      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border-b border-gray-300 py-2 outline-none focus:border-[#8B2C4A]"
        />
        {errors.password && (
          <p className="text-red-500 text-xs mt-1">
            {errors.password}
          </p>
        )}
      </div>

      {/* BUTTON */}
      <button
        type="submit"
        className="w-full bg-[#8B2C4A] text-white py-2 rounded-full mt-4 hover:opacity-90"
      >
        Login
      </button>

    </form>

  </div>
</div>
  );
};

export default AdminLogin;