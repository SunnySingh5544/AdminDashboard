import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 1. Import your Layout component
//    THE FIX: Changed path from "./Layout" to "./Componets/Layout.jsx"
import Layout from "./Componets/Layout.jsx"; 

// 2. Import all your page components
import Dashboard from "./Pages/Dasboard.jsx";
import UserManagement from "./Pages/UserManagement.jsx";
import ChannelManagement from "./Pages/ChannelManagement.jsx";
import CategoryManagement from "./Pages/CategoryManagement.jsx";
import CourseManagement from "./Pages/CourseManagement.jsx";
import PlaylistManagement from "./Pages/PlaylistManagement.jsx";
import QuizManagement from "./Pages/QuizManagement.jsx";
import Statistics from "./Pages/Statistic.jsx";
import HDashboard from "./Pages/HelpDesk/HDashboard.jsx";
import Calender from "./Pages/Calender.jsx";
import Customer from "./Pages/HelpDesk/Customer.jsx";
import CreateTicket from "./Pages/HelpDesk/Ticket/Create.jsx";
import Details from "./Pages/HelpDesk/Ticket/Details.jsx";
import List from "./Pages/HelpDesk/Ticket/List.jsx";
import ListPage from "./Pages/Membership/ListPage.jsx";
import PricingPlans from"./Pages/Membership/Pricing.jsx";
import AnalyticsDashboard from "./Pages/Membership/AnalyticsDashboard.jsx";




export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 3. Set Layout as the parent route. */}
        <Route path="/" element={<Layout />}>

          {/* 4. Nest your pages inside. */}
          <Route index element={<Dashboard />} /> 
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="user-management" element={<UserManagement />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="channels" element={<ChannelManagement />} />
          <Route path="categories" element={<CategoryManagement />} />
          <Route path="courses" element={<CourseManagement />} />
          <Route path="playlists" element={<PlaylistManagement />} />
          <Route path="quizzes" element={<QuizManagement />} />
          <Route path="hdashboard" element={<HDashboard />} />
          <Route path="customer" element={<Customer />} />
          <Route path="calender" element={<Calender />} />
          <Route path="/help-desk/ticket/create" element={<CreateTicket />} />
          <Route path="/help-desk/ticket/details" element={<Details />} />
          <Route path="/help-desk/ticket/list" element={<List />} />
          <Route path="/pricing" element={<PricingPlans />} />
          <Route path="/listpage" element={<ListPage />} />
          <Route path="AnalyticsDashboard" element={<AnalyticsDashboard />} />

          /help-desk/ticket/create
          {/* Add all your other page routes here */}

        </Route>
      </Routes>
    </BrowserRouter>
  );
}



// import React from "react";
// // import { Routes, Route } from "react-router-dom";
// import Sidebar from "./Componets/Sidebar.jsx";
// import UserManagement from "./Pages/UserManagement.jsx";
// // import Landing from "./Pages/Landing.jsx";
// import ChannelManagement from "./Pages/ChannelManagement.jsx";
// import CategoryManagement from "./Pages/CategoryManagement.jsx";
// import CourseManagement from "./Pages/CourseManagement.jsx";
// import PlaylistManagement from "./Pages/PlaylistManagement.jsx";
// import QuizManagement from "./Pages/QuizManagement.jsx";
// import Dashboard from "./Pages/Dasboard.jsx";
// import Statistics from "./Pages/Statistic.jsx";
// // import Chartwidgets from "./Pages/Charts.jsx";
// // import Quiz from "./Quiz.jsx";
// // import { User } from "lucide-react";

// export default function App() {
//   return (
//     // <div className="flex min-h-screen w-full bg-gray-50 font-sans">

//     //   {/* Sidebar always visible */}
//     //   <Sidebar />

//     //   {/* Page Right Side */}
//     //   <main className="flex-1 p-6">
//     //     <Routes>
//     //       {/* <Route path="/user-management" element={<UserManagement />} />
//     //       <Route path="/" element={<div className="text-center p-10 text-3xl">Dashboard Page</div>} /> */}
//     //     </Routes>
//     //   </main>

//     // </div>
//     <>
    
//        <Sidebar />
//        <Dashboard/>
//         {/* <Landing /> */}
//      <UserManagement />
//       <ChannelManagement />
//       <CategoryManagement />
//    <CourseManagement />
//     <PlaylistManagement />
//     <QuizManagement />
//     <Statistics /> 
//     {/* <Charts />  */}
    
//     {/* <Quiz/> */}
   
   
//     </>
//   );
// }
