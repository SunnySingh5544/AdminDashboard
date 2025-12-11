import React, { useState } from "react";
import { Plus, Trash2, Edit, ArrowLeft } from "lucide-react";

const QuizManagement = ({ playlistId, videoId, channelName, courseName, onBack }) => {
  // Frontend-only mock data
  const initialQuiz = {
    _id: 1,
    questions: [
      {
        _id: 1,
        timestamp: 15,
        question: "What is React?",
        options: ["Library", "Framework", "Language", "Database"],
        correctAnswer: "Library",
      },
      {
        _id: 2,
        timestamp: 45,
        question: "What is JSX?",
        options: ["JavaScript XML", "JavaScript eXtension", "JSON XML", "None"],
        correctAnswer: "JavaScript XML",
      },
    ],
  };

  const [quiz, setQuiz] = useState(initialQuiz);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [currentEditQuestion, setCurrentEditQuestion] = useState(null);
  const [formData, setFormData] = useState({
    timestamp: "",
    question: "",
    options: "",
    correctAnswer: "",
  });

  const handleOpenModal = (type, question = null) => {
    setModalType(type);
    setCurrentEditQuestion(question);
    setFormData(
      question
        ? {
            timestamp: question.timestamp,
            question: question.question,
            options: question.options.join(", "),
            correctAnswer: question.correctAnswer,
          }
        : { timestamp: "", question: "", options: "", correctAnswer: "" }
    );
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setCurrentEditQuestion(null);
    setError(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setLoading(true);
    setError(null);

    const optionsArray = formData.options.split(",").map((opt) => opt.trim());
    if (optionsArray.length < 2) {
      setError("Please provide at least 2 options");
      setLoading(false);
      return;
    }
    if (!optionsArray.includes(formData.correctAnswer.trim())) {
      setError("Correct answer must be one of the provided options");
      setLoading(false);
      return;
    }

    if (modalType === "add") {
      const newQuestion = {
        _id: Date.now(),
        timestamp: Number(formData.timestamp),
        question: formData.question.trim(),
        options: optionsArray,
        correctAnswer: formData.correctAnswer.trim(),
      };
      setQuiz({
        ...quiz,
        questions: [...quiz.questions, newQuestion],
      });
    } else if (modalType === "edit" && currentEditQuestion) {
      const updatedQuestions = quiz.questions.map((q) =>
        q._id === currentEditQuestion._id
          ? {
              ...q,
              timestamp: Number(formData.timestamp),
              question: formData.question.trim(),
              options: optionsArray,
              correctAnswer: formData.correctAnswer.trim(),
            }
          : q
      );
      setQuiz({ ...quiz, questions: updatedQuestions });
    }

    setLoading(false);
    handleCloseModal();
  };

  const handleDelete = (questionId) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      setQuiz({
        ...quiz,
        questions: quiz.questions.filter((q) => q._id !== questionId),
      });
    }
  };

  const formatTimestamp = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-rose-200 to-slate-300 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-slate-800">Quiz Management</h1>
          <div className="flex items-center space-x-4">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center space-x-2 px-6 py-3 bg-slate-200 text-slate-800 rounded-xl hover:bg-slate-300 transition-colors font-medium"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back</span>
              </button>
            )}
            <button
              onClick={() => handleOpenModal("add")}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
            >
              <Plus className="w-5 h-5" />
              <span>Add Question</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100/80 backdrop-blur-sm border border-red-300 text-red-700 rounded-xl">
            {error}
          </div>
        )}

        {/* Glassy Card */}
        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
          <h3 className="text-xl font-bold mb-6 text-slate-800">
            Quiz for "{courseName || 'Course'}" in "{channelName || 'Channel'}"
            {videoId && <span className="text-sm text-slate-600 block mt-1">Video ID: {videoId}</span>}
          </h3>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-300/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Question</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Options</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">Correct Answer</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50">
                {quiz?.questions?.length ? (
                  quiz.questions
                    .sort((a, b) => a.timestamp - b.timestamp)
                    .map((q) => (
                      <tr key={q._id} className="hover:bg-white/30 transition-colors">
                        <td className="px-6 py-5 whitespace-nowrap text-sm font-semibold text-slate-800">
                          {formatTimestamp(q.timestamp)}
                          <div className="text-xs text-slate-500 font-normal">({q.timestamp}s)</div>
                        </td>
                        <td className="px-6 py-5 text-sm text-slate-600 max-w-md">{q.question}</td>
                        <td className="px-6 py-5 text-sm text-slate-600">{q.options.join(", ")}</td>
                        <td className="px-6 py-5 text-sm font-semibold text-slate-800">{q.correctAnswer}</td>
                        <td className="px-6 py-5 whitespace-nowrap text-right">
                          <div className="flex justify-end space-x-3">
                            <button 
                              onClick={() => handleOpenModal("edit", q)} 
                              className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => handleDelete(q._id)} 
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
                      No questions found. Click 'Add Question' to create your first quiz question.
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
              {modalType === "add" ? "Add Question" : "Edit Question"}
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Timestamp (seconds) *</label>
                <input
                  type="number"
                  name="timestamp"
                  value={formData.timestamp}
                  onChange={handleChange}
                  min="0"
                  step="1"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  placeholder="e.g., 30"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Question *</label>
                <textarea
                  name="question"
                  value={formData.question}
                  onChange={handleChange}
                  rows="3"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  placeholder="Enter your question here..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Options (comma-separated) *</label>
                <input
                  type="text"
                  name="options"
                  value={formData.options}
                  onChange={handleChange}
                  placeholder="Option A, Option B, Option C"
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Correct Answer *</label>
                <input
                  type="text"
                  name="correctAnswer"
                  value={formData.correctAnswer}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  placeholder="Must match one of the options exactly"
                  required
                />
              </div>

              {error && (
                <div className="p-3 bg-red-100/80 backdrop-blur-sm border border-red-300 text-red-700 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-slate-200">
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
                  disabled={loading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Saving..." : modalType === "add" ? "Add Question" : "Update Question"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizManagement;