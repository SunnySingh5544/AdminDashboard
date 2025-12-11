import React, { useState } from "react";

const PublishCourseModal = ({ onClose }) => {

  const [courseTitle, setCourseTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [channels, setChannels] = useState([]);
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handlePublishCourse = () => {
    alert("Course Published Successfully!");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/20 backdrop-blur-xl p-6 rounded-2xl border border-white/30 w-[500px] shadow-2xl space-y-5">

        <h2 className="text-2xl font-bold text-white/90">Publish New Course</h2>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">Title</label>
          <input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            className="w-full border border-white/30 bg-white/10 text-white rounded-lg p-2"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-white/30 bg-white/10 text-white rounded-lg p-2 h-24"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">Course Image</label>
          <input type="file" onChange={handleImageUpload} className="w-full text-white" />
          {image && <img src={image} className="w-full h-40 mt-2 object-cover rounded-lg border border-white/40" />}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-white/30 bg-white/10 text-white rounded-lg p-2"
          >
            <option value="">Select Category</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
            <option value="AI / ML">AI / ML</option>
            <option value="Cyber Security">Cyber Security</option>
          </select>
        </div>

        {/* Channels Multi */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">Channels</label>
          <select
            multiple
            value={channels}
            onChange={(e) => setChannels([...e.target.selectedOptions].map(o => o.value))}
            className="w-full border border-white/30 bg-white/10 text-white rounded-lg p-2 h-28"
          >
            <option value="Youtube">Youtube</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="LinkedIn">LinkedIn</option>
          </select>
        </div>

        {/* Preview */}
        {(courseTitle || image) && (
          <div className="bg-white/10 p-4 rounded-xl border border-white/30 space-y-2">
            <h4 className="text-lg font-semibold text-white/90">Preview</h4>
            {image && (<img src={image} className="w-full h-32 object-cover rounded-lg border border-white/40" />)}
            <p className="text-white font-medium">{courseTitle}</p>
            <p className="text-white/80 text-sm">{description}</p>
            <p className="text-white/90 text-sm">Category: <b>{category}</b></p>
            <p className="text-white/90 text-sm">Channels: {channels.join(", ")}</p>
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handlePublishCourse}
          disabled={!courseTitle || !description || !image}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg disabled:bg-indigo-300"
        >
          Publish Course
        </button>

      </div>
    </div>
  );
};

export default PublishCourseModal;
