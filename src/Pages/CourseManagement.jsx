import React, { useState } from "react";
import { Plus, Trash2, Edit } from "lucide-react";

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [channels, setChannels] = useState([
    { id: 1, name: "Channel 1" },
    { id: 2, name: "Channel 2" },
  ]);
  const [categories, setCategories] = useState([
    { id: 1, name: "Category 1" },
    { id: 2, name: "Category 2" },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseName, setCourseName] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [courseImageUrl, setCourseImageUrl] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedChannels, setSelectedChannels] = useState([]);

  const openModal = (course = null) => {
    setEditingCourse(course);
    if (course) {
      setCourseName(course.name);
      setCourseDescription(course.description);
      setCourseImageUrl(course.imageUrl || "");
      setSelectedCategory(course.categoryId || "");
      setSelectedChannels(course.channels || []);
    } else {
      setCourseName("");
      setCourseDescription("");
      setCourseImageUrl("");
      setSelectedCategory("");
      setSelectedChannels([]);
    }
    setModalOpen(true);
  };

  const saveCourse = () => {
    if (!courseName.trim() || !courseDescription.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    const newCourse = {
      id: editingCourse ? editingCourse.id : Date.now(),
      name: courseName,
      description: courseDescription,
      imageUrl: courseImageUrl,
      categoryId: selectedCategory,
      channels: selectedChannels,
    };

    if (editingCourse) {
      setCourses(courses.map((c) => (c.id === editingCourse.id ? newCourse : c)));
    } else {
      setCourses([...courses, newCourse]);
    }

    setModalOpen(false);
  };

  const deleteCourse = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-rose-200 to-slate-300 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-slate-800">Course Management</h1>
          <button
            onClick={() => openModal()}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
          >
            <Plus className="w-5 h-5" />
            <span>Add Course</span>
          </button>
        </div>

        {/* Glassy Card */}
        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-300/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Channels</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50">
                {courses.length > 0 ? (
                  courses.map((course) => (
                    <tr key={course.id} className="hover:bg-white/30 transition-colors">
                      <td className="px-6 py-5 whitespace-nowrap text-sm font-semibold text-slate-800">{course.name}</td>
                      <td className="px-6 py-5 text-sm text-slate-600 max-w-md">{course.description}</td>
                      <td className="px-6 py-5 text-sm text-slate-600">
                        {categories.find((cat) => cat.id === course.categoryId)?.name || "N/A"}
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-600">
                        {course.channels.map((chId) => channels.find((ch) => ch.id === chId)?.name).join(", ") || "N/A"}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-right">
                        <div className="flex justify-end space-x-3">
                          <button 
                            onClick={() => openModal(course)} 
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => deleteCourse(course.id)} 
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-12 text-slate-500 text-lg">
                      No courses found. Add your first course to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 p-4">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 w-full max-w-lg border border-white/50">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">
              {editingCourse ? "Edit Course" : "Add Course"}
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Course Name</label>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="Enter course name"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <textarea
                  value={courseDescription}
                  onChange={(e) => setCourseDescription(e.target.value)}
                  placeholder="Enter course description"
                  rows="3"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={courseImageUrl}
                  onChange={(e) => setCourseImageUrl(e.target.value)}
                  placeholder="Enter image URL"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                >
                  <option value="">Select a category...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Channels (Hold Ctrl/Cmd to select multiple)</label>
                <select
                  multiple
                  value={selectedChannels}
                  onChange={(e) =>
                    setSelectedChannels([...e.target.selectedOptions].map((o) => Number(o.value)))
                  }
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm min-h-[100px]"
                >
                  {channels.map((ch) => (
                    <option key={ch.id} value={ch.id}>{ch.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setModalOpen(false)} 
                  className="px-6 py-3 bg-slate-200 text-slate-800 rounded-xl hover:bg-slate-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  onClick={saveCourse} 
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
                >
                  {editingCourse ? "Update Course" : "Add Course"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseManagement;