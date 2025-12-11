import React, { useState } from "react";
import { Plus, Trash2, Edit } from "lucide-react";

const PlaylistManagement = () => {
  // Mock Data
  const initialPlaylists = [
    { _id: 1, type: "playlist", link: "https://youtube.com/playlist?list=PL123", channelId: { name: "Channel A" }, courseId: { name: "Course X" } },
    { _id: 2, type: "video", link: "https://youtube.com/watch?v=abcd", channelId: { name: "Channel B" }, courseId: { name: "Course Y" } },
  ];

  const initialCourses = [
    { _id: 1, name: "Course X", channels: [{ _id: 1, name: "Channel A" }] },
    { _id: 2, name: "Course Y", channels: [{ _id: 2, name: "Channel B" }] },
  ];

  const initialChannels = [
    { _id: 1, name: "Channel A" },
    { _id: 2, name: "Channel B" },
  ];

  const [playlists, setPlaylists] = useState(initialPlaylists);
  const [courses] = useState(initialCourses);
  const [channels] = useState(initialChannels);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [currentEditItem, setCurrentEditItem] = useState(null);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedChannelId, setSelectedChannelId] = useState("");
  const [contentType, setContentType] = useState("playlist");
  const [link, setLink] = useState("");

  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setCurrentEditItem(item);
    setContentType(item?.type || "playlist");
    setSelectedCourseId(item?.courseId?._id || "");
    setSelectedChannelId(item?.channelId?._id || "");
    setLink(item?.link || "");
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setCurrentEditItem(null);
    setSelectedCourseId("");
    setSelectedChannelId("");
    setLink("");
  };

  const handleSubmit = () => {
    if (!selectedCourseId || !selectedChannelId || !link.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    const newItem = {
      _id: currentEditItem?._id || Date.now(),
      type: contentType,
      link,
      courseId: courses.find(c => c._id === Number(selectedCourseId)) || null,
      channelId: channels.find(c => c._id === Number(selectedChannelId)) || null,
    };

    if (modalType === "add") {
      setPlaylists([...playlists, newItem]);
    } else {
      setPlaylists(playlists.map(p => (p._id === currentEditItem._id ? newItem : p)));
    }

    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this content?")) {
      setPlaylists(playlists.filter(p => p._id !== id));
    }
  };

  const channelsForSelectedCourse = selectedCourseId
    ? courses.find(c => c._id === Number(selectedCourseId))?.channels || []
    : channels;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-rose-200 to-slate-300 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-slate-800">Playlist Management</h1>
          <button
            onClick={() => handleOpenModal("add")}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Content</span>
          </button>
        </div>

        {/* Glassy Card */}
        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-300/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Link</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Channel</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Course</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50">
                {playlists.length > 0 ? (
                  playlists.map((playlist) => (
                    <tr key={playlist._id} className="hover:bg-white/30 transition-colors">
                      <td className="px-6 py-5 whitespace-nowrap text-sm font-semibold text-slate-800 capitalize">
                        {playlist.type}
                      </td>
                      <td className="px-6 py-5 text-sm text-blue-600 hover:text-blue-800 max-w-md truncate">
                        <a href={playlist.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {playlist.link}
                        </a>
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-600">{playlist.channelId?.name || "N/A"}</td>
                      <td className="px-6 py-5 text-sm text-slate-600">{playlist.courseId?.name || "N/A"}</td>
                      <td className="px-6 py-5 whitespace-nowrap text-right">
                        <div className="flex justify-end space-x-3">
                          <button
                            onClick={() => handleOpenModal("edit", playlist)}
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(playlist._id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                            title="Delete"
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
                      No content found. Add your first playlist or video to get started!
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
              {modalType === "add" ? "Add Content" : "Edit Content"}
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Select Course</label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                >
                  <option value="">Select a course...</option>
                  {courses.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Select Channel</label>
                <select
                  value={selectedChannelId}
                  onChange={(e) => setSelectedChannelId(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                >
                  <option value="">Select a channel...</option>
                  {channelsForSelectedCourse.map((ch) => (
                    <option key={ch._id} value={ch._id}>{ch.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Content Type</label>
                <select
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                >
                  <option value="playlist">YouTube Playlist</option>
                  <option value="video">Single YouTube Video</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  YouTube Link / ID
                </label>
                <input
                  type="text"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  placeholder={contentType === "video" ? "Video URL or ID" : "Playlist URL or ID"}
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-6 py-3 bg-slate-200 text-slate-800 rounded-xl hover:bg-slate-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
                >
                  {modalType === "add" ? "Add Content" : "Update Content"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistManagement;