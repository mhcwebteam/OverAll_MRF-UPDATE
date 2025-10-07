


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
//           uniqueId: `${userLegacyId}-${index}`,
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



// return (
//   <div className="overflow-y-auto">
//     <div className="absolute top-0 right-0 w-full overflow-hidden rounded-l-2xl shadow-2xl"></div>
//     <div className="relative z-10 md:p-6">
//       <div className="flex flex-col lg:flex-row gap-4">
//         <div className="flex-1">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
//             {projectResponse.length === 0 ? (
//               <div className="col-span-full text-center py-4">
//                 <p className="text-gray-500 text-lg">No projects found</p>
//               </div>
//             ) : (
//               projectResponse.map((card, index) => {
//                 const IconComponent = card.icon;
//                 const isCurrentCardHovered = hoveredCard === card.uniqueId;

//                 return (
//                   <div
//                     key={card.uniqueId}
//                     className={`cursor-pointer transition-all duration-500 ${
//                       isVisible
//                         ? "translate-y-0 opacity-100"
//                         : "translate-y-8 opacity-0"
//                     }`}
//                     style={{ transitionDelay: `${index * 100}ms` }}
//                     onClick={() => handleCardClick(card)}
//                     onMouseEnter={() => setHoveredCard(card.uniqueId)}
//                     onMouseLeave={() => setHoveredCard(null)}
//                   >
//                     {/* Main Card */}
//                     <div
//                       className={`
//                         relative rounded-2xl backdrop-blur-sm
//                         transform transition-all duration-300 overflow-hidden h-32
//                         ${
//                           isCurrentCardHovered
//                             ? "scale-105 shadow-2xl"
//                             : "shadow-lg hover:shadow-xl"
//                         }
//                       `}
//                       style={{
//                         background: `linear-gradient(135deg, ${card.color} 0%, ${card.color}99 100%)`,
//                         boxShadow: isCurrentCardHovered
//                           ? `0 20px 40px -8px ${card.color}60, 0 0 0 1px ${card.color}40`
//                           : `0 10px 25px -5px ${card.color}40, 0 0 0 1px ${card.color}30`,
//                       }}
//                     >
//                       {/* Subtle Pattern Overlay */}
//                       <div
//                         className="absolute inset-0 opacity-10"
//                         style={{
//                           backgroundImage: `radial-gradient(circle at 20% 20%, white 1px, transparent 1px)`,
//                           backgroundSize: "20px 20px",
//                         }}
//                       ></div>

//                       {/* Three Dots Menu */}
//                       <div className="absolute top-4 right-4">
//                         <div className="flex flex-col gap-1">
//                           <div className="w-1 h-1 bg-white/60 rounded-full"></div>
//                           <div className="w-1 h-1 bg-white/60 rounded-full"></div>
//                           <div className="w-1 h-1 bg-white/60 rounded-full"></div>
//                         </div>
//                       </div>

//                       {/* Content */}
//                       <div className="relative z-10 h-full p-5 flex items-center">
//                         {/* Icon Container */}
//                         <div
//                           className={`
//                             flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center 
//                             bg-white/20 backdrop-blur-sm border border-white/30
//                             transition-all duration-300
//                             ${isCurrentCardHovered ? "scale-110 bg-white/30" : ""}
//                           `}
//                         >
//                           <IconComponent size={24} className="text-white" />
//                         </div>

//                         {/* Content Section */}
//                         <div className="flex-1 ml-4 min-w-0">
//                           <div className="mb-1">
//                             <h3 className="text-white text-sm font-medium leading-tight mb-0.5">
//                               {card.title}
//                             </h3>
//                             <div className="text-white/90 text-xs leading-none mt-2">
//                              {card.description}
//                             </div>
//                           </div>
//                         </div>

//                         {/* Status Indicator */}
//                         <div className="absolute bottom-5 right-5">
//                           <div
//                             className={`w-2 h-2 rounded-full bg-white/60 transition-all duration-300 ${
//                               isCurrentCardHovered
//                                 ? "bg-white/90 scale-125"
//                                 : ""
//                             }`}
//                           ></div>
//                         </div>
//                       </div>

//                       {/* Hover Shine Effect */}
//                       <div
//                         className={`
//                           absolute inset-0 rounded-2xl transition-all duration-700 pointer-events-none
//                           ${
//                             isCurrentCardHovered
//                               ? "bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-100"
//                               : "opacity-0"
//                           }
//                         `}
//                       ></div>

//                       {/* Bottom Accent Line */}
//                       <div
//                         className={`
//                           absolute bottom-0 left-0 h-1 bg-white/40 rounded-b-2xl transition-all duration-500
//                           ${isCurrentCardHovered ? "w-full" : "w-1/2"}
//                         `}
//                       ></div>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </div>

//         <div className="lg:w-1/3 w-full">
//           <CustomCalendar />
//         </div>
//       </div>
//     </div>
//   </div>
// );

// }

// export default Modules;