import { useEffect, useState } from "react";
import userApi from "../../services/userApi.js";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";

const Profile = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
 
  // FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await userApi.get("/profile/me");

      setForm({
        name: res.data.name || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      });

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE PROFILE
  const handleSave = async () => {
    try {
      await userApi.patch("/profile/update", form);

      alert("Profile updated successfully");

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">

      <div className="bg-white w-full max-w-3xl rounded shadow p-8">

        {/* Heading */}
        <h1 className="text-3xl font-semibold mb-8 flex items-center gap-2">
           Edit Profile
        </h1>

        {/* Form */}
        <div className="space-y-6">

          {/* Name */}
          <div>
            <label className="block text-gray-600 mb-1">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter name"
              className="w-full border-b outline-none py-2"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">
              Registered Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full border-b outline-none py-2"
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-gray-600 mb-1">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter mobile"
              className="w-full border-b outline-none py-2"
            />
          </div>

          {/* Forgot Password */}
          <div>
            <button className="text-pink-700 font-medium">
              Forgot Password?
            </button>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="bg-pink-700 hover:bg-pink-800 text-white px-8 py-3 rounded-full"
          >
            Save
          </button>

        </div>

      </div>
    </div>
        <Footer/>
    </>
  );
};

export default Profile;