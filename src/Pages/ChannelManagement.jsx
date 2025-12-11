import React, { useState } from "react";
import { Plus, Trash2, Edit } from "lucide-react";

const ChannelManagement = () => {
  const [channels, setChannels] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [currentEditItem, setCurrentEditItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    imageUrl: "",
    link: ""
  });

  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setCurrentEditItem(item);
    if (item) {
      setFormData({
        name: item.name,
        description: item.description,
        imageUrl: item.imageUrl,
        link: item.link
      });
    } else {
      setFormData({ name: "", description: "", imageUrl: "", link: "" });
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setCurrentEditItem(null);
    setFormData({ name: "", description: "", imageUrl: "", link: "" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.description.trim() || !formData.imageUrl.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    const itemData = {
      id: currentEditItem?.id || Date.now(),
      name: formData.name.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim(),
      link: formData.link.trim(),
    };

    if (modalType === "add") {
      setChannels([...channels, itemData]);
    } else {
      setChannels(
        channels.map((ch) => (ch.id === currentEditItem.id ? itemData : ch))
      );
    }

    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this channel?")) {
      setChannels(channels.filter((ch) => ch.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-rose-200 to-slate-300 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-slate-800">Channel Management</h1>
          <button
            onClick={() => handleOpenModal("add")}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Channel</span>
          </button>
        </div>

        {/* Glassy Card */}
        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-300/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Image</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50">
                {channels.length > 0 ? (
                  channels.map((channel) => (
                    <tr key={channel.id} className="hover:bg-white/30 transition-colors">
                      <td className="px-6 py-5 whitespace-nowrap">
                        <img
                          src={channel.imageUrl}
                          alt={channel.name}
                          className="h-14 w-14 rounded-xl object-cover shadow-md border-2 border-white/50"
                        />
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm font-semibold text-slate-800">{channel.name}</td>
                      <td className="px-6 py-5 text-sm text-slate-600 max-w-md">{channel.description}</td>
                      <td className="px-6 py-5 whitespace-nowrap text-right">
                        <div className="flex justify-end space-x-3">
                          <button 
                            onClick={() => handleOpenModal("edit", channel)} 
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(channel.id)} 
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
                    <td colSpan="4" className="text-center py-12 text-slate-500 text-lg">
                      No channels found. Add your first channel to get started!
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
              {modalType === "add" ? "Add New Channel" : "Edit Channel"}
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Channel Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Original Website Link</label>
                <input
                  type="url"
                  name="link"
                  value={formData.link}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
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
                  {modalType === "add" ? "Add Channel" : "Update Channel"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChannelManagement;