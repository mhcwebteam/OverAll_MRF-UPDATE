


// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Globe, Calendar, Settings, Users, BarChart3, FileText, Database, Briefcase, Loader } from 'lucide-react';
// import CustomCalendar from '../Components/DashboardBoxes/CustomCalendar';
// import { API_BASE_URL } from '../config/config';
// import axios from 'axios';

// function Modules() {
//   const [hoveredCard, setHoveredCard] = useState(null);
//   const [isVisible, setIsVisible] = useState(false);
//   const [projectResponse, setProjectResponse] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [userToken] = useState(() => {
//     return JSON.parse(localStorage.getItem('userInfo')) || {};
//   });

//   const navigate = useNavigate();

//   useEffect(() => {
//     setTimeout(() => setIsVisible(true), 100);
//   }, []);

//   const moduleCards = [
//     { icon: Globe, color: '#FF6B6B', bgColor: 'bg-red-200', borderColor: 'border-red-200', textColor: 'text-red-700', path: '/dashboard', description: 'Access company intranet'},
//     { icon: Calendar, color: '#4ECDC4', bgColor: 'bg-teal-200', borderColor: 'border-teal-200', textColor: 'text-teal-700', path: '/dashboard', description: 'Learning management system' },
//     { icon: Database, color: '#45B7D1', bgColor: 'bg-blue-200', borderColor: 'border-blue-200', textColor: 'text-blue-700', path: '/dashboard', description: 'SAP module data management' },
//     { icon: Users, color: '#A855F7', bgColor: 'bg-purple-200', borderColor: 'border-purple-200', textColor: 'text-purple-700', path: '/dashboard',  description: 'Human Resources portal' },
//     { icon: BarChart3, color: '#F59E0B', bgColor: 'bg-amber-200', borderColor: 'border-amber-200', textColor: 'text-amber-700', path: '/dashboard',  description: 'Knowledge and insights' },
//     { icon: FileText, color: '#10B981', bgColor: 'bg-emerald-200', borderColor: 'border-emerald-200', textColor: 'text-emerald-700', path: '/dashboard', description: 'Information related to loans' },
//     { icon: Briefcase, color: '#EF4444', bgColor: 'bg-rose-200', borderColor: 'border-rose-200', textColor: 'text-rose-700', path: '/dashboard', description: 'Legal services and IT' },
//     { icon: BarChart3, color: '#6366F1', bgColor: 'bg-indigo-200', borderColor: 'border-indigo-200', textColor: 'text-indigo-700', path: '/dashboard',description: 'Marketing campaign tools' },
//     { icon: BarChart3, color: '#EC4899', bgColor: 'bg-pink-200', borderColor: 'border-pink-200', textColor: 'text-pink-700', path: '/dashboard', description: 'IT services, support' },
//     { icon: BarChart3, color: '#22C55E', bgColor: 'bg-green-200', borderColor: 'border-green-200', textColor: 'text-green-700', path: '/dashboard', description: 'Travel and grid system' },
//     { icon: BarChart3, color: '#0EA5E9', bgColor: 'bg-sky-200', borderColor: 'border-sky-200', textColor: 'text-sky-700', path: '/dashboard', description: 'MHCPL events and updates' },
//   ];

//   const handleCardClick = (card) => {
//     const projectData = {
//       id: card.uniqueId, // Use uniqueId instead of id
//       title: card.title,
//       description: card.description,
//       color: card.color,
//       bgColor: card.bgColor,
//       textColor: card.textColor
//     };

//     localStorage.setItem('selectedProject', JSON.stringify(projectData));

//     navigate(card.path, {
//       state: {
//         projectId: card.uniqueId,
//         projectTitle: card.title,
//         projectDescription: card.description,
//         projectColor: card.color,
//         projectBgColor: card.bgColor,
//         projectTextColor: card.textColor
//       }
//     });
//   };

//   const getUserProjects = async () => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const response = await axios.get(`${API_BASE_URL}/project`, {
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//           Authorization: `Bearer ${userToken.token}`,
//         },
//       });

//       const projects = response?.data?.data || [];
//       const userLegacyId = response?.data?.user_legacy_id; 

//       const styledProjects = projects.map((proj, index) => {
//         const style = moduleCards[index % moduleCards.length]; 
//         return {
//           uniqueId: `${userLegacyId}-${index}`, // Create unique ID for each card
//           id: userLegacyId,
//           title: proj || `Project ${index + 1}`,
//           description: proj.description || "No description provided",
//           ...style,
//         };
//       });

//       setProjectResponse(styledProjects);
//     } catch (error) {
//       console.error("Error fetching projects:", error);
//       setError("Failed to load projects. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (userToken.token) {
//       getUserProjects();
//     } else {
//       setIsLoading(false);
//       setError("No authentication token found");
//     }
//   }, [userToken.token]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center gap-4">
//           <Loader className="w-8 h-8 animate-spin text-blue-500" />
//           <p className="text-gray-600">Loading projects...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
//           <h3 className="text-red-800 font-semibold mb-2">Error Loading Projects</h3>
//           <p className="text-red-600 mb-4">{error}</p>
//           <button 
//             onClick={() => getUserProjects()}
//             className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
//           >
//             Try Again
//           </button>
//        </div>
//       </div>
//     );
//   }

// // return (
// //     <div className="overflow-y-auto max-h-[calc(130vh-140px)]">
// //       <div className="absolute top-0 right-0 w-full overflow-hidden rounded-l-2xl shadow-2xl"></div>
// //       <div className="relative z-10 md:p-4">
// //         <div className="flex flex-col lg:flex-row gap-3">
// //           <div className="flex-1">
// //             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"> {/* Reduced gap */}
// //               {projectResponse.length === 0 ? (
// //                 <div className="col-span-full text-center py-4">
// //                   <p className="text-gray-500 text-lg">No projects found</p>
// //                 </div>
// //               ) : (
// //                 projectResponse.map((card, index) => {
// //                   const IconComponent = card.icon;
// //                   const isCurrentCardHovered = hoveredCard === card.uniqueId;

// //                   return (
// //                     <div
// //                       key={card.uniqueId}
// //                       className={`cursor-pointer transition-all duration-700 ${
// //                         isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
// //                       }`}
// //                       style={{ transitionDelay: `${index * 100}ms` }}
// //                       onClick={() => handleCardClick(card)}
// //                       onMouseEnter={() => setHoveredCard(card.uniqueId)}
// //                       onMouseLeave={() => setHoveredCard(null)}
// //                     >
// //                       <div
// //                         className={`
// //                           relative rounded-xl ${card.bgColor} border border-white/20 backdrop-blur-sm
// //                           transform transition-all duration-500 overflow-hidden
// //                           ${isCurrentCardHovered 
// //                             ? "scale-[1.02] -translate-y-1 shadow-xl" // Reduced scale and shadow
// //                             : "shadow-md hover:shadow-lg" // Reduced base shadow
// //                           }
// //                         `}
// //                       >
// //                           <div
// //                             className={`absolute inset-0 rounded-2xl transition-all duration-1000 ${
// //                               isCurrentCardHovered ? "opacity-[0.15]" : "opacity-0"
// //                             }`}
// //                             style={{
// //                               backgroundImage: `
// //                                 radial-gradient(circle at 20% 30%, ${card.color}40 0%, transparent 40%),
// //                                 radial-gradient(circle at 80% 70%, ${card.color}30 0%, transparent 40%),
// //                                 radial-gradient(circle at 40% 80%, ${card.color}20 0%, transparent 40%)
// //                               `,
// //                             }}
// //                           ></div>

// //                         {/* Content */}
// //                         <div className="relative z-20 h-full p-4 flex flex-col justify-between"> {/* Reduced padding */}
// //                           {/* Header */}
// //                           <div className="flex items-start gap-3"> {/* Reduced gap */}
// //                             <div
// //                               className={`
// //                                 flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center
// //                                 bg-white/90 backdrop-blur-sm transition-all duration-500
// //                                 ${isCurrentCardHovered ? "scale-105 rotate-3 shadow-lg" : "scale-100 shadow-md"} // Reduced animation
// //                               `}
// //                               style={{
// //                                 border: `2px solid ${card.color}100`,
// //                                 boxShadow: isCurrentCardHovered
// //                                   ? `0 15px 25px ${card.color}80` // Reduced shadow
// //                                   : `0 8px 15px ${card.color}40` // Reduced base shadow
// //                               }}
// //                             >
// //                               <IconComponent
// //                                 size={28} // Reduced icon size from 32 to 28
// //                                 style={{ color: card.color }}
// //                               />
// //                             </div>

// //                             <div className="flex-1 min-w-0">
// //                               <h3
// //                                 className={`font-bold text-base md:text-lg ${card.textColor} leading-tight mb-1 transition-all duration-300 ${
// //                                   isCurrentCardHovered ? "transform translate-x-1" : ""
// //                                 }`}
// //                               >
// //                                 {card.title}
// //                               </h3>
// //                             </div>
// //                           </div>

// //                           {/* Accent bar */}
// //                           <div
// //                             className="mt-2 h-0.5 rounded-full transition-all duration-500" // Reduced height and margin
// //                             style={{
// //                               background: `linear-gradient(90deg, ${card.color} 0%, ${card.color}60 70%, transparent 100%)`,
// //                               width: isCurrentCardHovered ? "100%" : "50%",
// //                               opacity: isCurrentCardHovered ? 0.8 : 0.4
// //                             }}
// //                           ></div>



// //                           <div className="flex-1 mt-1"> {/* Reduced margin */}
// //                             <p
// //                               className={`text-gray-600 text-xs md:text-sm leading-relaxed transition-all duration-300 ${
// //                                 isCurrentCardHovered
// //                                   ? "opacity-100 transform translate-x-1" // Reduced translation
// //                                   : "opacity-100"
// //                               }`}
// //                             >
// //                               {card.description}
// //                             </p>
// //                           </div>
// //                         </div>

// //                         {/* Shine Effect */}
// //                         <div
// //                           className={`absolute inset-0 rounded-xl transition-all duration-700 pointer-events-none ${
// //                             isCurrentCardHovered
// //                               ? "bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-100" // Reduced opacity
// //                               : "opacity-0"
// //                           }`}
// //                           style={{
// //                             animation: isCurrentCardHovered ? 'pulse 2s infinite' : 'none'
// //                           }}
// //                         ></div>


// //                       </div>
// //                     </div>
// //                   );
// //                 })
// //               )}
// //             </div>
// //           </div>
// //           <div className="lg:w-1/3 w-full">
// //             <CustomCalendar />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );


// return (
//     <div className="overflow-y-auto max-h-[calc(130vh-140px)]">
//       <div className="absolute top-0 right-0 w-full overflow-hidden rounded-l-2xl shadow-2xl"></div>
//       <div className="relative z-10 md:p-6">
//         <div className="flex flex-col lg:flex-row gap-4">
//           <div className="flex-1">
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//               {projectResponse.length === 0 ? (
//                 <div className="col-span-full text-center py-4">
//                   <p className="text-gray-500 text-lg">No projects found</p>
//                 </div>
//               ) : (
//                 projectResponse.map((card, index) => {
//                   const IconComponent = card.icon;
//                   const isCurrentCardHovered = hoveredCard === card.uniqueId;

//                   return (
//                     <div
//                       key={card.uniqueId}
//                       className={`cursor-pointer transition-all duration-700 ${
//                         isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
//                       }`}
//                       style={{ transitionDelay: `${index * 100}ms` }}
//                       onClick={() => handleCardClick(card)}
//                       onMouseEnter={() => setHoveredCard(card.uniqueId)}
//                       onMouseLeave={() => setHoveredCard(null)}
//                     >
//                       {/* Outer Glow Container */}
//                       <div className="relative">
//                         {/* Background Glow Effect */}
//                         <div
//                           className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-500 ${
//                             isCurrentCardHovered ? "opacity-60 scale-105" : "opacity-30 scale-100"
//                           }`}
//                           style={{
//                             backgroundColor: card.color,
//                             transform: isCurrentCardHovered ? 'scale(1.05)' : 'scale(1)'
//                           }}
//                         ></div>

//                         {/* Main Card */}
//                         <div
//                           className={`
//                             relative rounded-2xl ${card.bgColor} border-2 backdrop-blur-sm
//                             transform transition-all duration-500 overflow-hidden 
//                             ${isCurrentCardHovered 
//                               ? "scale-[1.05] -translate-y-3 shadow-2xl border-opacity-80" 
//                               : "shadow-xl border-opacity-40 hover:shadow-2xl"
//                             }
//                           `}
//                           style={{
//                             borderColor: card.color,
//                             boxShadow: isCurrentCardHovered
//                               ? `0 25px 50px -12px ${card.color}40, 
//                                  0 0 0 1px ${card.color}20,
//                                  inset 0 1px 0 rgba(255,255,255,0.9)`
//                               : `0 20px 25px -5px ${card.color}30, 
//                                  0 0 0 1px ${card.color}10,
//                                  inset 0 1px 0 rgba(255,255,255,0.6)`
//                           }}
//                         >
//                           {/* Animated Gradient Overlay */}
//                           <div
//                             className={`absolute inset-0 rounded-2xl transition-all duration-700 ${
//                               isCurrentCardHovered
//                                 ? "bg-gradient-to-br from-white/40 via-white/20 to-transparent opacity-100"
//                                 : "bg-gradient-to-br from-white/20 to-transparent opacity-60"
//                             }`}
//                           ></div>



//                           {/* Content */}
//                           <div className="relative z-20 h-full p-3 flex flex-col justify-between">
//                             {/* Header */}
//                             <div className="flex items-start gap-4">
//                               {/* Icon Container with Enhanced Effects */}
//                               <div
//                                 className={`
//                                   flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center 
//                                   bg-white/95 backdrop-blur-md transition-all duration-500
//                                   ${isCurrentCardHovered ? "scale-110 rotate-6 shadow-2xl" : "scale-100 shadow-lg"}
//                                 `}
//                                 style={{
//                                   border: `3px solid ${card.color}30`,
//                                   boxShadow: isCurrentCardHovered
//                                     ? `0 20px 40px ${card.color}40, 
//                                        0 0 0 2px ${card.color}20,
//                                        inset 0 2px 0 rgba(255,255,255,0.8)`
//                                     : `0 15px 30px ${card.color}30, 
//                                        0 0 0 1px ${card.color}15,
//                                        inset 0 1px 0 rgba(255,255,255,0.6)`
//                                 }}
//                               >
//                                 <IconComponent
//                                   size={32}
//                                   style={{ 
//                                     color: card.color,
//                                     filter: isCurrentCardHovered ? "drop-shadow(0 4px 8px rgba(0,0,0,0.1))" : "none"
//                                   }}
//                                 />
//                               </div>

//                               {/* Accent Line with Glow */}
//                               <div
//                                 className="w-1 mt-2 transition-all duration-500 rounded-full"
//                                 style={{
//                                   backgroundColor: card.color,
//                                   height: isCurrentCardHovered ? "3rem" : "2.5rem",
//                                   // boxShadow: isCurrentCardHovered 
//                                   //   ? `0 0 10px ${card.color}10, 0 0 5px ${card.color}20`
//                                   //   : `0 0 10px ${card.color}10`
//                                 }}
//                               ></div>

//                                    {/* <div
//                             className="mt-2 h-0.5 rounded-full transition-all duration-500" // Reduced height and margin
//                             style={{
//                               background: `linear-gradient(90deg, ${card.color} 0%, ${card.color}60 70%, transparent 100%)`,
//                               width: isCurrentCardHovered ? "100%" : "50%",
//                               opacity: isCurrentCardHovered ? 0.8 : 0.4
//                             }}
//                           ></div> */}

//                               <div className="flex-1 min-w-0">
//                                 <h3
//                                   className={`font-bold text-lg md:text-xl ${card.textColor} leading-tight mb-1 transition-all duration-300 ${
//                                     isCurrentCardHovered ? "transform translate-x-2 scale-105" : ""
//                                   }`}
//                                   style={{
//                                     textShadow: isCurrentCardHovered ? `0 2px 10px ${card.color}30` : "none"
//                                   }}
//                                 >
//                                   {card.title}
//                                 </h3>
//                               </div>
//                             </div>

//                             {/* Animated Accent Bar */}
//                             <div
//                               className="mt-3 h-1 rounded-full transition-all duration-700"
//                               style={{
//                                 background: `linear-gradient(90deg, 
//                                   ${card.color} 0%, 
//                                   ${card.color}80 50%, 
//                                   ${card.color}40 100%)`,
//                                 width: isCurrentCardHovered ? "100%" : "60%",
//                                 opacity: isCurrentCardHovered ? 1 : 0.6,
//                                 boxShadow: isCurrentCardHovered 
//                                   ? `0 4px 15px ${card.color}40`
//                                   : `0 2px 8px ${card.color}20`
//                               }}
//                             ></div>

//                             {/* Description */}
//                             <div className="flex-1 mt-3">
//                               <p
//                                 className={`text-gray-700 text-sm md:text-base leading-relaxed transition-all duration-500 ${
//                                   isCurrentCardHovered
//                                     ? "opacity-100 transform translate-x-3 scale-105"
//                                     : "opacity-90"
//                                 }`}
//                                 style={{
//                                   textShadow: isCurrentCardHovered ? "0 1px 2px rgba(255,255,255,0.8)" : "none"
//                                 }}
//                               >
//                                 {card.description}
//                               </p>
//                             </div>
//                           </div>

//                           {/* Shine Effect */}
//                           {/* <div
//                             className={`absolute inset-0 rounded-2xl transition-all duration-1000 pointer-events-none ${
//                               isCurrentCardHovered
//                                 ? "bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-100 -skew-x-12"
//                                 : "opacity-0"
//                             }`}
//                             style={{
//                               animation: isCurrentCardHovered ? 'shine 2s ease-in-out infinite' : 'none'
//                             }}
//                           ></div> */}

//                           {/* Corner Accents */}
//                           {/* <div
//                             className={`absolute top-0 right-0 w-16 h-16 transition-all duration-500 ${
//                               isCurrentCardHovered ? "opacity-100" : "opacity-0"
//                             }`}
//                             style={{
//                               background: `radial-gradient(circle at top right, ${card.color}30 0%, transparent 70%)`
//                             }}
//                           ></div> */}
//                           {/* <div
//                             className={`absolute bottom-0 left-0 w-16 h-16 transition-all duration-500 ${
//                               isCurrentCardHovered ? "opacity-100" : "opacity-0"
//                             }`}
//                             style={{
//                               background: `radial-gradient(circle at bottom left, ${card.color}20 0%, transparent 70%)`
//                             }}
//                           ></div> */}
//                         </div>
//                       </div>

//                       {/* Add custom animation for shine effect */}
//                       {/* <style jsx>{`
//                         @keyframes shine {
//                           0% { transform: translateX(-100%) skewX(-12deg); }
//                           100% { transform: translateX(200%) skewX(-12deg); }
//                         }
//                       `}</style> */}
//                     </div>
//                   );
//                 })
//               )}
//             </div>
//           </div>
//           <div className="lg:w-1/3 w-full">
//             <CustomCalendar />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Modules;


import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IoArrowBack, IoStatsChart, IoCalendar, IoFolderOpen } from "react-icons/io5";
import { Loader2, TrendingUp, Users, FileText, Clock, Target, Activity } from "lucide-react";
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

// Mock data for demonstration
const mockSubProjects = {
  data: [
    { sub_project_id: 1, sub_project_name: "User Authentication Module" },
    { sub_project_id: 2, sub_project_name: "Dashboard Analytics" },
    { sub_project_id: 3, sub_project_name: "Report Generation" },
    { sub_project_id: 4, sub_project_name: "Data Visualization" },
    { sub_project_id: 5, sub_project_name: "API Integration" },
    { sub_project_id: 6, sub_project_name: "Mobile Optimization" }
  ]
};

const EnhancedDashboard = () => {
  const [showNotification, setShowNotification] = useState(true);
  const [projectInfo, setProjectInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [subProjects, setSubProjects] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const { state } = location;
    if (state?.projectTitle) {
      const projectData = {
        id: state.projectId || 1,
        title: state.projectTitle || "Project Management System",
        description: state.projectDescription || "Comprehensive project management and tracking system",
        color: state.projectColor || '#3B82F6',
        bgColor: state.projectBgColor || '#ffffff',
        textColor: state.projectTextColor || '#111827'
      };
      setProjectInfo(projectData);
    } else {
      // Set default project if no state
      const defaultProject = {
        id: 1,
        title: "Project Management System",
        description: "Comprehensive project management and tracking system",
        color: '#3B82F6',
        bgColor: '#ffffff',
        textColor: '#111827'
      };
      setProjectInfo(defaultProject);
    }

    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      setSubProjects(mockSubProjects);
    }, 1500);
  }, [location, navigate]);

  // Chart data
  const barChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Task Completion',
        data: [65, 78, 66, 82, 90, 76],
        backgroundColor: projectInfo?.color ? `${projectInfo.color}40` : 'rgba(59, 130, 246, 0.4)',
        borderColor: projectInfo?.color || '#3B82F6',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const doughnutData = {
    labels: ['Completed', 'In Progress', 'Pending'],
    datasets: [
      {
        data: [45, 30, 25],
        backgroundColor: [
          projectInfo?.color ? `${projectInfo.color}` : '#10B981',
          '#F59E0B',
          '#6B7280'
        ],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 12 }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { padding: 10 }
      },
      x: {
        grid: { display: false }
      }
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 15,
          font: { size: 11 }
        }
      }
    }
  };

  const handleBackToModules = () => navigate('/modules');

  // Enhanced Loading Component
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          {/* Animated Logo/Icon */}
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-pulse"></div>
            <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
            <IoFolderOpen className="w-8 h-8 text-blue-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>

          {/* Loading Text */}
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Loading Dashboard</h3>
            <p className="text-gray-500">Setting up your project workspace...</p>
          </div>

          {/* Progress Dots */}
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>

          {/* Loading Progress Bar */}
          <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl w-full mx-auto p-6 lg:p-10 space-y-8">
        {/* Enhanced Header Section */}
        <div className="mb-8">
          {projectInfo && (
            <div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${projectInfo.bgColor || '#ffffff'}ee, ${projectInfo.color || '#3B82F6'}0a)`,
                borderLeft: `6px solid ${projectInfo.color || '#3B82F6'}`
              }}
            >
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="absolute top-0 right-0 w-64 h-64 rounded-full"
                  style={{ backgroundColor: projectInfo.color }}
                ></div>
                <div
                  className="absolute bottom-0 left-0 w-48 h-48 rounded-full"
                  style={{ backgroundColor: projectInfo.color }}
                ></div>
              </div>

              <div className="relative z-10">
                {/* Top Section */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                  <button
                    onClick={handleBackToModules}
                    className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm text-gray-700 rounded-xl hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl border border-white/60 hover:border-white group w-fit"
                  >
                    <IoArrowBack className="text-lg group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Modules</span>
                  </button>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full">
                      <div
                        className="w-3 h-3 rounded-full animate-pulse"
                        style={{ backgroundColor: projectInfo.color }}
                      ></div>
                      <span className="text-sm font-medium text-gray-600">Active Project</span>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl"
                        style={{
                          backgroundColor: `${projectInfo.color}20`,
                          color: projectInfo.color
                        }}
                      >
                        <IoFolderOpen className="text-3xl" />
                      </div>
                      <div>
                        <h1
                          className="text-3xl lg:text-4xl font-bold mb-2"
                          style={{ color: projectInfo.textColor }}
                        >
                          {projectInfo.title}
                        </h1>
                        {projectInfo.description && (
                          <p
                            className="text-lg opacity-80"
                            style={{ color: projectInfo.textColor }}
                          >
                            {projectInfo.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Stats Cards */}
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl text-center shadow-lg">
                      <div className="text-3xl font-bold text-gray-800">{subProjects?.data?.length || 0}</div>
                      <div className="text-sm text-gray-600 mt-1">Sub-Projects</div>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl text-center shadow-lg">
                      <div className="text-3xl font-bold text-green-600">85%</div>
                      <div className="text-sm text-gray-600 mt-1">Completion</div>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl text-center shadow-lg">
                      <div className="text-3xl font-bold text-orange-600">12</div>
                      <div className="text-sm text-gray-600 mt-1">Active Tasks</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-8">
          {/* Left Column - SubProjects */}
          <div className="col-span-12 xl:col-span-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <IoFolderOpen className="text-blue-600 text-xl" />
                  </div>
                  Sub-Projects
                </h2>
                <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-medium">
                  {subProjects?.data?.length || 0} items
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {subProjects?.data?.length > 0 ? (
                  subProjects.data.map((sub, index) => {
                    const colors = [
                      { bg: 'from-red-400 to-red-500', text: 'text-white', icon: 'bg-white/20' },
                      { bg: 'from-emerald-400 to-teal-500', text: 'text-white', icon: 'bg-white/20' },
                      { bg: 'from-blue-400 to-blue-500', text: 'text-white', icon: 'bg-white/20' },
                      { bg: 'from-purple-400 to-purple-600', text: 'text-white', icon: 'bg-white/20' },
                      { bg: 'from-orange-400 to-orange-500', text: 'text-white', icon: 'bg-white/20' },
                      { bg: 'from-pink-400 to-pink-500', text: 'text-white', icon: 'bg-white/20' }
                    ];
                    const colorScheme = colors[index % colors.length];

                    return (
                      <div
                        key={sub.sub_project_id}
                        className={`group relative bg-gradient-to-br ${colorScheme.bg} rounded-3xl p-6 cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 hover:scale-105 overflow-hidden`}
                      >
                        {/* Decorative circles */}
                        <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
                        <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/10 rounded-full transform translate-y-6 -translate-x-6"></div>

                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-6">
                            <div
                              className={`w-14 h-14 ${colorScheme.icon} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm`}
                            >
                              <FileText className="w-7 h-7 text-white" />
                            </div>
                            <div className="flex flex-col items-end">
                              <div className="w-6 h-1 bg-white/40 rounded-full mb-1"></div>
                              <div className="w-4 h-1 bg-white/40 rounded-full mb-1"></div>
                              <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <h3 className={`font-bold ${colorScheme.text} mb-2 text-lg leading-tight`}>
                              {sub.sub_project_name}
                            </h3>
                            <p className={`${colorScheme.text} opacity-80 text-sm`}>
                              Manage and track project progress
                            </p>
                          </div>

                          <div className={`flex items-center justify-between ${colorScheme.text} opacity-90 text-sm mb-4`}>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{Math.floor(Math.random() * 20) + 5} tasks</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                              <span className="font-medium">Active</span>
                            </div>
                          </div>

                          {/* Progress section */}
                          <div className="mt-6">
                            <div className="flex justify-between items-center mb-2">
                              <span className={`text-xs ${colorScheme.text} opacity-80`}>Progress</span>
                              <span className={`text-xs font-bold ${colorScheme.text}`}>
                                {Math.floor(Math.random() * 40) + 60}%
                              </span>
                            </div>
                            <div className="w-full bg-white/20 rounded-full h-2">
                              <div
                                className="h-2 bg-white/90 rounded-full transition-all duration-1000 group-hover:animate-pulse shadow-sm"
                                style={{ width: `${Math.floor(Math.random() * 40) + 60}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="col-span-full text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IoFolderOpen className="text-2xl text-gray-400" />
                    </div>
                    <p className="text-gray-500 font-medium">No sub-projects found</p>

                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Charts and Analytics */}
          <div className="col-span-12 xl:col-span-4 space-y-8">
            {/* Progress Overview Chart */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <IoStatsChart className="text-blue-600 text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Progress Overview</h3>
              </div>
              <div className="h-72">
                <Bar data={barChartData} options={chartOptions} />
              </div>
            </div>

            {/* Task Distribution Chart */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Activity className="text-purple-600 text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Task Distribution</h3>
              </div>
              <div className="h-64">
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-600">Completed</span>
                  </div>
                  <span className="font-bold text-green-600">45</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-yellow-600" />
                    </div>
                    <span className="text-gray-600">In Progress</span>
                  </div>
                  <span className="font-bold text-yellow-600">30</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-gray-600" />
                    </div>
                    <span className="text-gray-600">Pending</span>
                  </div>
                  <span className="font-bold text-gray-600">25</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;