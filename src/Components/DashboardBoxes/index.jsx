




// import React, { useEffect, useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { IoArrowBack } from "react-icons/io5";
// import { Loader } from "lucide-react";
// import CustomCalendar from './CustomCalendar'; 
// import axios from 'axios';``
// import { API_BASE_URL } from '../../config/config';
// import { Bar } from 'react-chartjs-2';
// import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
// const getRandomData = () => labels.map(() => Math.floor(Math.random() * 100));

// const DashboardBoxes = () => {
//   const [showNotification, setShowNotification] = useState(true);
//   const [projectInfo, setProjectInfo] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [subProjects, setSubProjects] = useState([]);

//   const userToken = JSON.parse(localStorage.getItem('userInfo')) || {};
//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const { state } = location;
//     if (state?.projectTitle) {
//       const projectData = {
//         id: state.projectId,
//         title: state.projectTitle,
//         description: state.projectDescription,
//         color: state.projectColor,
//         bgColor: state.projectBgColor,
//         textColor: state.projectTextColor
//       };
//       setProjectInfo(projectData);
//       localStorage.setItem('selectedProject', JSON.stringify(projectData));
//     } else {
//       const savedProject = localStorage.getItem('selectedProject');
//       if (savedProject) {
//         setProjectInfo(JSON.parse(savedProject));
//       } else {
//         navigate('/modules');
//         return;
//       }
//     }

//     setTimeout(() => setIsLoading(false), 500);
//   }, [location, navigate]);

//   useEffect(() => {
//     if (projectInfo?.title) {
//       fetchSubProjects();
//     }
//   }, [projectInfo]);

//   const fetchSubProjects = async () => {
//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/subProject/${projectInfo?.title}`,
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             Accept: 'application/json',
//             Authorization: `Bearer ${userToken.token}`,
//           },
//         }
//       );
//       setSubProjects(response.data);

//       console.log(response?.data?.data, "data value");
//     } catch (error) {
//       console.error('Error fetching sub-projects:', error);
//     }
//   };

//   const chartData = {
//     labels,
//     datasets: [
//       {
//         label: 'Project Analytics',
//         data: getRandomData(),
//         backgroundColor: projectInfo?.color ? `${projectInfo.color}60` : 'rgba(54, 162, 235, 0.6)',
//         borderColor: projectInfo?.color || 'rgba(54, 162, 235, 1)',
//         borderWidth: 1,
//       },
//     ],
//   };

//   const chartOptions = {
//     responsive: true,
//     plugins: {
//       legend: { position: 'top' },
//       title: {
//         display: true,
//         text: projectInfo ? `${projectInfo.title} Analytics` : 'Project Analytics',
//       },
//     },
//   };

//   const handleBackToModules = () => navigate('/modules');

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center gap-4">
//           <Loader className="w-8 h-8 animate-spin text-blue-500" />
//           <p className="text-gray-600">Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen pt-2 px-6 pb-6 relative">
//       {/* Header */}
//       <div className="mb-6 flex items-center gap-4">
//         <button
//           onClick={handleBackToModules}
//           className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
//         >
//           <IoArrowBack />
//           Back to Modules
//         </button>

//         {projectInfo && (
//           <div
//             className={`flex-1 p-4 rounded-lg border-l-4 ${projectInfo.bgColor || 'bg-gray-100'}`}
//             style={{ borderLeftColor: projectInfo.color || '#3B82F6' }}
//           >
//             <span className="text-sm text-gray-500">Active Project: </span>
//             <span className={`text-2xl font-bold ${projectInfo.textColor || 'text-gray-800'}`}>
//               {projectInfo.title}
//             </span>
//             {projectInfo.description && (
//               <p className="text-gray-600 mt-1">{projectInfo.description}</p>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="grid grid-cols-12 gap-4">
//         {/* Left Section - SubProjects */}
//         <div className="col-span-12 lg:col-span-7">
//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//             {subProjects?.data?.length > 0 ? (
//               subProjects?.data?.map((sub) => (
//                 <div
//                   key={sub.sub_project_id}
//                   className="box p-5 bg-white rounded-xl cursor-pointer bg-gradient-to-br from-blue-400 to-blue-600 hover:brightness-110 border border-[rgba(0,0,0,0.1)] flex items-center gap-4 transition-transform duration-300 transform hover:scale-105 shadow-lg"
//                 >
//                   <div className="info w-full text-center">
//                     <h3 className="font-semibold text-white">{sub.sub_project_name}</h3>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="text-gray-600">No sub-projects found</p>
//             )}
//           </div>
//         </div>

//         {/* Right Section - Chart & Calendar */}
//         <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
//           <div className="bg-white rounded-xl p-6 shadow-md h-[300px]">
//             <h2 className="text-lg font-semibold mb-2">Project Analytics</h2>
//             <div className="h-[240px]">
//               <Bar data={chartData} options={chartOptions} />
//             </div>
//           </div>
//           {/* <CustomCalendar /> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardBoxes;



import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IoArrowBack, IoStatsChart, IoCalendar, IoFolderOpen } from "react-icons/io5";
import { Loader, TrendingUp, Users, FileText, Clock, Target, ArrowLeftIcon } from "lucide-react";
import CustomCalendar from './CustomCalendar';
import axios from 'axios';
import { API_BASE_URL } from '../../config/config';
import { Bar, Doughnut } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const DashboardBoxes = () => {
  const [showNotification, setShowNotification] = useState(true);
  const [projectInfo, setProjectInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [subProjects, setSubProjects] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  const userToken = JSON.parse(localStorage.getItem('userInfo')) || {};
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const { state } = location;

    console.log(state,"state im it");
    if (state?.projectTitle) {
      const projectData = {
        id: state.projectId,
        title: state.projectTitle,
        description: state.projectDescription,
        color: state.projectColor,
        bgColor: state.projectBgColor,
        textColor: state.projectTextColor,
      };
      setProjectInfo(projectData);
      localStorage.setItem('selectedProject', JSON.stringify(projectData));
    } else {
      const savedProject = localStorage.getItem('selectedProject');
      if (savedProject) {
        setProjectInfo(JSON.parse(savedProject));
      } else {
        navigate('/modules');
        return;
      }
    }

    setTimeout(() => setIsLoading(false), 800);
  }, [location, navigate]);

  useEffect(() => {
    if (projectInfo?.title) {
      fetchSubProjects();
    }
  }, [projectInfo]);

  const fetchSubProjects = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/subProject/${projectInfo?.title}`,
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${userToken.token}`,
          },
        }
      );
      setSubProjects(response.data);
    } catch (error) {
      console.error('Error fetching sub-projects:', error);
    }
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader className="w-8 h-8 animate-spin text-blue-500" />
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screenmax-w-7xl w-full mx-auto p-6
                rounded-3xl shadow-2xl 
                border border-gray-300 
                bg-gradient-to-br from-pink-100 via-gray-50 to-gray-100 space-y-10">
      <div>
        {projectInfo && (
          <div
            className="bg-white/80 backdrop-blur-sm  rounded-3xl p-2 shadow-2xl border border-white/50 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${projectInfo.bgColor || '#ffffff'}ee, ${projectInfo.color || '#3B82F6'}0a)`,
              borderLeft: `6px solid ${projectInfo.color || '#3B82F6'}`
            }}
          >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="absolute top-0 right-0 rounded-full"
                style={{ backgroundColor: projectInfo.color }}
              ></div>
              <div
                className="absolute bottom-0 left-0 w-48 h-48 rounded-full"
                style={{ backgroundColor: projectInfo.color }}
              ></div>
            </div>

            <div className="relative z-10">
              {/* Top Section */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
             

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full">
                    <div
                      className="w-3 h-3 rounded-full animate-pulse"
                      style={{ backgroundColor: projectInfo.color }}
                    ></div>
                    <span className="text-sm font-medium text-gray-600">Active Project</span>
                  </div>
                </div>
        <motion.button
  onClick={handleBackToModules}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="flex items-center gap-2 px-5 py-2 text-white  rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
  style={{ backgroundColor: projectInfo.color }}
>
  <ArrowLeftIcon className="w-5 h-5" />
  Back to module
</motion.button>
               
              </div>

              {/* Project Info */}
              <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl"
                      style={{
                        backgroundColor: `${projectInfo.color}20`,
                        color: projectInfo.color
                      }}
                    >
                      <IoFolderOpen className="text-2xl" />
                    </div>
                    <div>
                      <h1
                        className="text-3xl lg:text-4xl font-bold"
                       style={{
                        color: projectInfo.color
                      }}
                      >
                        {projectInfo.title}
                      </h1>
                     
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="flex flex-wrap gap-4 pr-10">
                  <div className="bg-white/70 backdrop-blur-sm  p-2 rounded-2xl text-center shadow-lg">
                    <div 
                       style={{
                        color: projectInfo.color
                   
                    }} className="text-3xl font-bold">{subProjects?.data?.length || 0} </div>
                    <div className="text-sm text-gray-600 mt-1">Sub-Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-12 gap-6">

        <div className="col-span-12 xl:col-span-8">
          <div className="bg-gray-100 rounded-2xl p-6 shadow-sm border border-gray-200/60 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <IoFolderOpen className="text-blue-500" />
                Sub-Projects
              </h2>
              <span className="text-sm text-gray-500 px-3 py-1 rounded-full bg-white">
                {subProjects?.data?.length || 0} items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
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
                      className={`group relative rounded-xl p-2 cursor-pointer transition-all duration-500
               bg-gradient-to-br ${colorScheme.bg} 
               shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 overflow-hidden backdrop-blur-sm`}
                    >
                      {/* Decorative circles */}
                      {/* <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                      <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
                      <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/10 rounded-full transform translate-y-6 -translate-x-6"></div> */}

                      <div className="relative z-10 backdrop-blur-sm  rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`w-12 h-12 ${colorScheme.icon} rounded-2xl flex items-center justify-center  group-hover:scale-110 transition-transform duration-300`}
                          >
                            <FileText className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex flex-col items-end">
                            <div className="w-6 h-1 bg-white/40 rounded-full mb-1"></div>
                            <div className="w-4 h-1 bg-white/40 rounded-full mb-1"></div>
                            <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                          </div>
                        </div>

                        <div>
                          <h3 className={` ${colorScheme.text} text-white text-sm font-bold leading-tight`}>
                            {sub.sub_project_name}
                          </h3>
                          <p className={`${colorScheme.text} opacity-70 text-sm`}>
                            Manage and track project progress
                          </p>
                        </div>
                      </div>
                    </div>
                  );

                })
              ) : (
                <div className="col-span-full text-center py-10">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                    <IoFolderOpen className="text-2xl text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">No sub-projects found</p>

                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Charts */}
        <div className="col-span-12 xl:col-span-4 space-y-6">
          {/* Bar Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200/60">
            <div className="flex items-center gap-2 mb-4">
              <IoStatsChart className="text-blue-500 text-lg" />
              <h3 className="font-semibold text-gray-900">Progress Overview</h3>
            </div>
            <div className="h-64">
              <Bar data={barChartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardBoxes;
