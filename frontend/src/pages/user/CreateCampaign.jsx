import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCategories } from "../../redux/slices/categorySlice";
import api from "../../services/userApi";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CreateCampaign = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);
  const { token } = useSelector((state) => state.auth);

  //  REF ADD
  const docRef = useRef(null);
  const imgRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    mobile: "",
    city: "",
    goal_amount: "",
    category_id: "",
    description: "",
    deadline: "",
    document: null,
    image: null,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        dispatch(setCategories(res.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchCategories();
  }, [dispatch]);

  const handleChange = (e) => {
    if (e.target.name === "document") {
      setForm({ ...form, document: e.target.files[0] });
    } else if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const validate = () => {
    let err = {};

      if (!form.title) err.title = "Title required";
  else if (!/^[A-Za-z0-9 ,.()-]{10,150}$/.test(form.title))
    err.title = "10–150 characters required";

    if (!form.mobile) err.mobile = "Mobile required";
    else if (!/^[1-9][0-9]{9}$/.test(form.mobile))
      err.mobile = "Invalid mobile";

    if (!form.city) err.city = "City required";
    else if (!/^[A-Za-z ]{3,15}$/.test(form.city))
      err.city = "Invalid city";

    if (!form.goal_amount) err.goal_amount = "Goal required";
    else if (form.goal_amount < 50000 || form.goal_amount > 50000000)
      err.goal_amount = "50k - 5Cr only";

    if (!form.category_id) err.category_id = "Select category";

    if (!form.description) err.description = "Description required";
    else if (form.description.length < 15 || form.description.length > 250)
      err.description = "15-250 chars";

    if (!form.deadline) err.deadline = "Deadline required";
    else {
      const today = new Date();
      const selected = new Date(form.deadline);

      const min = new Date();
      min.setDate(today.getDate() + 90);

      const max = new Date();
      max.setDate(today.getDate() + 548);

      if (selected < min || selected > max)
        err.deadline = "90 days - 1.5 year";
    }

    if (!form.document) {
  err.document = "File is required";
} else {
  const allowedExtensions = [".pdf", ".jpg", ".jpeg", ".png", ".webp"];

  const fileName = form.document.name.toLowerCase();
  const isValid = allowedExtensions.some(ext => fileName.endsWith(ext));

  if (!isValid) {
    err.document = "Only PDF or Image files are allowed";
  }
}

    if (!form.image) err.image = "Image required";
    else if (!form.image.name.match(/\.(jpg|jpeg|png)$/))
      err.image = "Only jpg/png";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      return setErrors(validationErrors);
    }

    try {
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("mobile", form.mobile);
      formData.append("city", form.city);
      formData.append("goal_amount", form.goal_amount);
      formData.append("category_id", form.category_id);
      formData.append("description", form.description);
      formData.append("deadline", form.deadline);
      formData.append("document", form.document);
      formData.append("image", form.image);

      await api.post("/campaigns/create", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Campaign Created ");

      // reset form state
      setForm({
        title: "",
        mobile: "",
        city: "",
        goal_amount: "",
        category_id: "",
        description: "",
        deadline: "",
        document: null,
        image: null,
      });

      setErrors({});

      // FILE INPUT RESET (MAIN FIX)
      if (docRef.current) docRef.current.value = "";
      if (imgRef.current) imgRef.current.value = "";

    } catch (err) {
      console.log(err);
      alert("Error creating campaign");
    }
  };

  return (
    <>
   
    <Navbar/>
 <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-10">
  

  <div className="bg-white w-[620px] rounded-2xl shadow-xl p-8 border border-gray-200">

    {/* TITLE */}
    <h2 className="text-lg font-semibold text-gray-800 mb-6">
      Create Fundraiser
    </h2>

    <form onSubmit={handleSubmit} className="space-y-5">

      {/* INPUT STYLE COMMON */}
      {/* reuse mentally: soft border + rounded + focus glow */}

      {/* NAME */}
      <div>
        <input
          name="title"
          value={form.title}
          placeholder="Campaign Title"
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
          focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A] transition"
        />
       {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      {/* MOBILE */}
      <div>
        <input
          name="mobile"
          value={form.mobile}
          placeholder="Mobile Number"
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
          focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A] transition"
        />
        {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
      </div>

      {/* CITY */}
      <div>
        <input
          name="city"
          value={form.city}
          placeholder="City"
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
          focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A] transition"
        />
        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
      </div>

      {/* GOAL */}
      <div>
        <input
          name="goal_amount"
          value={form.goal_amount}
          placeholder="Goal Amount"
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
          focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A] transition"
        />
        {errors.goal_amount && <p className="text-red-500 text-xs mt-1">{errors.goal_amount}</p>}
      </div>

      {/* CATEGORY */}
      <div>
        <select
          name="category_id"
          value={form.category_id}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
          focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A] transition"
        >
          <option value="">Select Category</option>
          {categories?.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id}</p>}
      </div>

      {/* DESCRIPTION */}
      <div>
        <textarea
          name="description"
          value={form.description}
          placeholder="Describe your fundraiser..."
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 
          focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A] transition"
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
      </div>

      {/* DEADLINE */}
      <div>
       <label className="block text-sm mb-1">Select Deadline</label>
<input
  type="date"
  name="deadline"
  value={form.deadline}
  onChange={handleChange}
  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50"
/>
      </div>

      {/* FILE UPLOAD */}
      <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">

        <label className="text-sm font-medium text-gray-700">
          Upload Document (PDF)
        </label>

        <input
          type="file"
          name="document"
          ref={docRef}
          onChange={handleChange}
          className="w-full mt-2 text-sm"
        />

        {form.document && (
          <p className="text-green-600 text-xs mt-1">{form.document.name}</p>
        )}

        {errors.document && (
          <p className="text-red-500 text-xs mt-1">{errors.document}</p>
        )}

        <label className="text-sm font-medium text-gray-700 mt-4 block">
          Upload Image
        </label>

        <input
          type="file"
          name="image"
          ref={imgRef}
          onChange={handleChange}
          className="w-full mt-2 text-sm"
        />

        {form.image && (
          <p className="text-green-600 text-xs mt-1">{form.image.name}</p>
        )}

        {errors.image && (
          <p className="text-red-500 text-xs mt-1">{errors.image}</p>
        )}

      </div>

      {/* BUTTON BAR */}
      <div className="flex justify-between items-center mt-6 border-t pt-4">

        <button
          type="button"
          onClick={() => window.history.back()}
          className="text-gray-500 hover:text-black transition"
        >
          Close
        </button>

        <button
          type="submit"
          className="bg-[#8B2C4A] text-white px-7 py-2.5 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition"
        >
          Continue
        </button>

      </div>

    </form>
  </div>
</div>
<Footer/>
 </>
  );
};

export default CreateCampaign;