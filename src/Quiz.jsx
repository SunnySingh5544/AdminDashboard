import React, { useState, useMemo } from "react";

// SVG Icon Components
const XIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const CheckIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="3"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const PublishCourseModal = ({ onClose }) => {

  // page toggle
  const [isQuizPage, setIsQuizPage] = useState(false);

  // course page states
  const [videoType, setVideoType] = useState(""); 
  const [courses, setCourses] = useState("");
  const [channel, setChannel] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [videoTime, setVideoTime] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  // quiz page states
  const [question, setQuestion] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correct, setCorrect] = useState("A");
  const [quizList, setQuizList] = useState([]);

  const inputStyles = "w-full border border-white/30 bg-white/10 text-white rounded-lg p-2.5 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-colors";

  // validation
  const isFormInvalid = useMemo(() => {
    return !videoType || !courses || !channel || !videoLink;
  }, [videoType, courses, channel, videoLink]);

  const handlePublishCourse = () => {
    if (isFormInvalid) return;
    console.log("FINAL DATA TO SAVE:", {videoType,courses,channel,videoLink,videoTime,quizList});
    setIsPublished(true);
  };

  const addQuizToList = () => {
    if(!question || !optA || !optB || !optC || !optD) return;
    setQuizList([...quizList, {question,optA,optB,optC,optD,correct}]);
    //clear fields
    setQuestion("");setOptA("");setOptB("");setOptC("");setOptD("");setCorrect("A");
  };

  // QUIZ PAGE UI
  if(isQuizPage){
    return(
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-xl p-6 rounded-2xl border border-white/30 w-full max-w-2xl shadow-2xl relative">

          {/* close quiz page */}
          <button onClick={()=>setIsQuizPage(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
            <XIcon className="w-5 h-5"/>
          </button>

          <h2 className="text-2xl font-bold text-white/90 mb-4">Add MCQ Quiz</h2>

          <div className="space-y-3">

            <input className={inputStyles} placeholder="Question"
              value={question} onChange={e=>setQuestion(e.target.value)}/>

            <input className={inputStyles} placeholder="Option A"
              value={optA} onChange={e=>setOptA(e.target.value)}/>
            <input className={inputStyles} placeholder="Option B"
              value={optB} onChange={e=>setOptB(e.target.value)}/>
            <input className={inputStyles} placeholder="Option C"
              value={optC} onChange={e=>setOptC(e.target.value)}/>
            <input className={inputStyles} placeholder="Option D"
              value={optD} onChange={e=>setOptD(e.target.value)}/>

            <select value={correct} onChange={(e)=>setCorrect(e.target.value)} className={inputStyles}>
              <option>A</option><option>B</option><option>C</option><option>D</option>
            </select>

            <button onClick={addQuizToList}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg">
              Add Question
            </button>

            {quizList.length>0 && (
              <div className="text-white/90 bg-white/10 p-3 rounded-xl border border-white/20">
                <h3 className="font-semibold mb-2">Added Questions</h3>
                {quizList.map((q,i)=>(
                  <p key={i} className="text-sm mb-1">Q{i+1}: {q.question} (Correct: {q.correct})</p>
                ))}
              </div>
            )}

            <button onClick={()=>setIsQuizPage(false)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg mt-3">
              Save Quiz & Return
            </button>

          </div>
        </div>
      </div>
    );
  }

  // NORMAL COURSE PAGE UI
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-white/30 w-full max-w-lg shadow-2xl relative">

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <XIcon className="w-5 h-5" />
        </button>

        {isPublished ? (
          <div className="flex flex-col items-center justify-center space-y-6 py-10">
            <div className="w-16 h-16 bg-green-500/20 border-2 border-green-400 rounded-full flex items-center justify-center">
              <CheckIcon className="w-8 h-8 text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white/90">Course Published!</h2>
            <button onClick={onClose}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg">
              Close
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white/90">Publish New Course</h2>

            <select value={videoType} onChange={e=>setVideoType(e.target.value)} className={inputStyles}>
              <option value="" disabled>Select Video Type</option>
              <option value="Single Video">Single Video</option>
              <option value="Playlist">Playlist</option>
            </select>

            <select value={courses} onChange={e=>setCourses(e.target.value)} className={inputStyles}>
              <option value="" disabled>Select Course</option>
              <option>Web Development Bootcamp</option>
              <option>Data Science Bootcamp</option>
              <option>AI / ML Masterclass</option>
              <option>Cyber Security Bootcamp</option>
            </select>

            <select value={channel} onChange={e=>setChannel(e.target.value)} className={inputStyles}>
              <option value="" disabled>Select Channel</option>
              <option>Apna College</option>
              <option>CodeWithHarry</option>
              <option>Take U Forward</option>
              <option>Love Babbar</option>
              <option>Tech With Nana</option>
              <option>FreeCodeCamp</option>
            </select>

            <input value={videoLink} onChange={e=>setVideoLink(e.target.value)} placeholder="Video Link" className={inputStyles}/>
            <input value={videoTime} onChange={e=>setVideoTime(e.target.value)} placeholder="Time (mm:ss)" className={inputStyles}/>

            <button
              onClick={()=>setIsQuizPage(true)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-lg">
              Add Quiz Page
            </button>

            <button onClick={handlePublishCourse} disabled={isFormInvalid}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg disabled:opacity-50">
              Publish Course
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublishCourseModal;
