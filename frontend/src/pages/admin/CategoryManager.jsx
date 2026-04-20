import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCategories } from "../../redux/slices/categorySlice";
import api from "../../services/adminApi.js";
import AdminLayout from "../../components/admin/AdminLayout.jsx";

const CategoryManager = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);

  const [name, setName] = useState("");
  const [image, setImage] = useState(null); // 
  const [editId, setEditId] = useState(null);

  // FETCH
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    dispatch(setCategories(res.data));
  };

  // ADD / UPDATE
  const handleSubmit = async () => {
    if (!name) return alert("Category required");

    if (!/^[A-Za-z ]+$/.test(name)) {
      return alert("Only alphabets allowed");
    }

    if (name.length < 5) {
      return alert("Minimum 5 characters required");
    }

    try {
      //  FORM DATA (IMPORTANT)
      const formData = new FormData();
      formData.append("name", name);
      if (image) formData.append("image", image);

      if (editId) {
        await api.patch(`/categories/edit/${editId}`, formData);
        setEditId(null);
      } else {
        await api.post("/categories/create", formData); 
      }

      setName("");
      setImage(null);

      fetchCategories();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await api.delete(`/categories/delete/${id}`);
      fetchCategories();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  // EDIT
  const handleEdit = (cat) => {
    setName(cat.name);
    setEditId(cat.id);
  };

  return (
    <AdminLayout>
      <div>

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Categories Manager
        </h2>

        {/* ADD / EDIT CARD */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm mb-6">

          <h3 className="text-sm font-medium text-gray-600 mb-4">
            {editId ? "Update Category" : "Add New Category"}
          </h3>

          <div className="flex flex-col gap-4">

            {/* NAME INPUT */}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name"
              className="px-4 py-3 rounded-lg bg-white border border-gray-200 
              focus:outline-none focus:ring-2 focus:ring-[#8B2C4A]/30 focus:border-[#8B2C4A]"
            />

            {/* IMAGE INPUT (NEW) */}
            {!editId && (
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="text-sm"
              />
            )}

            {/* BUTTON */}
            <button
              onClick={handleSubmit}
              className="bg-[#8B2C4A] text-white px-6 py-2.5 rounded-full 
              shadow-sm hover:shadow-md hover:scale-105 transition w-fit"
            >
              {editId ? "Update" : "Add"}
            </button>

          </div>
        </div>

        {/* TABLE */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

          <table className="w-full text-sm">

            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Image</th> 
                <th className="p-4 text-left">Category Name</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id} className="border-t hover:bg-white">

                  <td className="p-4 text-gray-500">
                    #{cat.id}
                  </td>

                  {/* IMAGE SHOW */}
                  <td className="p-4">
                    {cat.image && (
                      <img
                        src={`http://localhost:5000/${cat.image}`}
                        alt={cat.name}
                        className="w-10 h-10 object-cover rounded-full"
                      />
                    )}
                  </td>

                  <td className="p-4 font-medium text-gray-800">
                    {cat.name}
                  </td>

                  <td className="p-4 flex gap-2">

                    <button
                      onClick={() => handleEdit(cat)}
                      className="px-4 py-1.5 text-xs rounded-full 
                      bg-blue-100 text-blue-600 hover:bg-blue-200"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="px-4 py-1.5 text-xs rounded-full 
                      bg-red-100 text-red-600 hover:bg-red-200"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </AdminLayout>
  );
};

export default CategoryManager;