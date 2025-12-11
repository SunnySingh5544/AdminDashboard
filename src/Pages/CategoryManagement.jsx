import React, { useState } from "react";
import { Plus, Trash2, Edit2 } from "lucide-react";

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCategory = {
      id: editId || Date.now(),
      name: formData.name.trim(),
    };

    if (isEditing) {
      setCategories(
        categories.map((cat) => (cat.id === editId ? newCategory : cat))
      );
      setIsEditing(false);
      setEditId(null);
    } else {
      setCategories([...categories, newCategory]);
    }

    setFormData({ name: "" });
  };

  const handleEdit = (category) => {
    setFormData({ name: category.name });
    setIsEditing(true);
    setEditId(category.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((cat) => cat.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-orange-100 to-gray-300 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Main Glass Container */}
        <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
          
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-orange-600 p-2 rounded-xl">
              <div className="w-6 h-6 bg-orange-400 rounded"></div>
            </div>
            <h1 className="text-4xl font-bold text-gray-800">Category Management</h1>
          </div>

          {/* Form Section */}
          <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-md mb-6 border border-white/50">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              {isEditing ? "Edit Category" : "Add New Category"}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && formData.name.trim()) {
                      handleSubmit(e);
                    }
                  }}
                  className="w-full bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Enter category name..."
                  required
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={handleSubmit}
                  disabled={!formData.name.trim()}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEditing ? (
                    <>
                      <Edit2 className="w-4 h-4" />
                      Update Category
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add Category
                    </>
                  )}
                </button>
                {isEditing && (
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditId(null);
                      setFormData({ name: "" });
                    }}
                    className="px-6 py-2.5 bg-white/60 backdrop-blur-sm text-gray-800 rounded-xl hover:bg-white/80 transition-all border border-gray-200"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category List */}
          <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-md border border-white/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Existing Categories</h2>
              <div className="bg-orange-100 px-3 py-1 rounded-full">
                <span className="text-sm font-semibold text-orange-600">
                  {categories.length} {categories.length === 1 ? 'Category' : 'Categories'}
                </span>
              </div>
            </div>
            
            {categories.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-orange-400" />
                </div>
                <p className="text-gray-500 text-lg">No categories found.</p>
                <p className="text-gray-400 text-sm mt-2">Add your first category to get started!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {categories.map((category, index) => (
                  <div
                    key={category.id}
                    className="bg-white/60 backdrop-blur-sm border border-white/50 rounded-xl p-4 flex justify-between items-center hover:bg-white/80 transition-all shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 text-lg">{category.name}</h3>
                        <p className="text-xs text-gray-500">ID: {category.id}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(category)}
                        className="p-2.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="p-2.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryManagement;