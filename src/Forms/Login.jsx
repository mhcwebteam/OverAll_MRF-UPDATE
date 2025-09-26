// import React, { useState, useEffect } from "react";
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import {
//   Box, TextField, Button, Typography, InputAdornment, IconButton, Paper
// } from "@mui/material";
// import { Visibility, VisibilityOff } from "@mui/icons-material";
// import { API_BASE_URL } from "../config/config";

// const Login = () => 
// {
//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({ username: "", password: "" });
//   const [userToken, setToken] = useState(() => {
//     return JSON.parse(localStorage.getItem('userInfo')) || {};
//   });
//   const [focusedField, setFocusedField] = useState(""); // NEW

//   const handleTogglePassword = () => setShowPassword(!showPassword);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   useEffect(() => {
//     if (userToken.token) {
//       navigate('/dashboard');
//     }
//   }, [navigate, userToken?.token]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const loginData = await axios.post(
//         `${API_BASE_URL}/login`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           }
//         }
//       );
//       //console.log(loginData);
//       const userInfo = 
//       {
//         token: loginData.data.token,
//         Emp_Id: loginData.data.employee.Emp_Id,
//         employee: loginData.data.employee.Employee_Name,
//         Email: loginData.data.employee.Email,
//         Is_Employee: loginData.data.employee.Is_Employee,
//         Emp_Category:loginData.data.employee.Emp_Category
//       };
    
//       localStorage.setItem('userInfo', JSON.stringify(userInfo));
//       navigate('/dashboard', { state: { refresh: true } });
//     } catch (error) {
//       console.error("Login Credentials Not Matched");
//     }
//   };
//   return (
//     <Box
//       position="relative"
//       width="100vw"
//       height="100vh"
//       overflow="hidden"
//     >
//       {/* Background Video */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         style={{
//           position: "absolute",
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//           top: 0,
//           left: 0,
//           zIndex: -2,
//         }}
//       >
//         <source src="/myHomeDashboard/bg.mp4" type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* Dark Overlay */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           zIndex: -1,
//         }}
//       />

//       {/* Login Form */}
//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         height="100%"
//       >
//         <Paper
//           elevation={0}
//           sx={{
//             p: 4,
//             width: 350,
//             height: 400,
//             borderRadius: 3,
//             backgroundColor: 'rgba(255, 255, 255, 0.15)',
//             backdropFilter: 'blur(8px)',
//             color: '#fff',
//             boxShadow: `
//               0 0 8px rgba(255, 255, 255, 0.6),
//               0 0 16px rgba(255, 255, 255, 0.4),
//               0 0 24px rgba(255, 255, 255, 0.2)
//             `
//           }}
//         >
//           {/* 🐼 Panda GIF (top middle inside login box) */}
//           <Box display="flex" justifyContent="center" mb={1}>
//             <img
//               src={focusedField === "password" ? "/myHomeDashboard/panda-closed.gif" : "/myHomeDashboard/panda-open.gif"}
//               alt="Panda"
//               style={{ width: 80, height: 80 }}
//             />
//           </Box>
//           <form onSubmit={handleSubmit}>
//             <TextField
//               fullWidth
//               margin="normal"
//               label="UserName"
//               name="username"
//               type="text"
//               value={formData.username}
//               onChange={handleChange}
//               onFocus={() => setFocusedField("username")} // NEW
//               onBlur={() => setFocusedField("")} // NEW
//               required
//               InputLabelProps={{ style: { color: '#fff' } }}
//               InputProps={{
//                 style: { color: '#fff' },
//                 sx: {
//                   '& input:-webkit-autofill': {
//                     WebkitBoxShadow: '0 0 0 1000px rgba(255, 255, 255, 0.1) inset',
//                     WebkitTextFillColor: '#fff',
//                     caretColor: '#fff',
//                     transition: 'background-color 5000s ease-in-out 0s',
//                   }
//                 }
//               }}
//             />
//             <TextField
//               fullWidth
//               margin="normal"
//               label="Password"
//               name="password"
//               type={showPassword ? "text" : "password"}
//               value={formData.password}
//               onChange={handleChange}
//               onFocus={() => setFocusedField("password")} // NEW
//               onBlur={() => setFocusedField("")} // NEW
//               required
//               InputLabelProps={{style:{color:'#fff'}}}
//               InputProps={{
//                 style: { color: '#fff' },
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <IconButton onClick={handleTogglePassword} edge="end" sx={{ color: '#fff' }}>
//                       {showPassword ? <VisibilityOff /> : <Visibility />}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//                 sx: {
//                   '& input:-webkit-autofill': {
//                     WebkitBoxShadow: '0 0 0 1000px rgba(255, 255, 255, 0.1) inset',
//                     WebkitTextFillColor: '#fff',
//                     caretColor: '#fff',
//                     transition: 'background-color 5000s ease-in-out 0s',
//                   }
//                 }
//               }}
//             />
//             <Box display="flex" justifyContent="center" mt={5}>
//               <Button
//                 type="submit"
//                 variant="contained"
//                 sx={{
//                   px: 5,
//                   bgcolor: "primary.main",
//                   width: 150,
//                   boxShadow: '0px 0px 12px rgba(255,255,255,0.6)',
//                   '&:hover': 
//                   {
//                     boxShadow: '0px 0px 20px rgba(255,255,255,0.9)',
//                     bgcolor: "primary.dark",
//                   },
//                 }}>
//                 Login
//               </Button>
//             </Box>

//             <Typography textAlign="center" sx={{ mt: 2, color: "#90caf9" }}>
//               <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
//                 Back
//               </Link>
//             </Typography>
//           </form>
//         </Paper>
//       </Box>
//     </Box>
//   );
// };

// export default Login;


import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, User, Lock, ArrowRight, Play, Maximize2, CircleX } from 'lucide-react';
import { FaRegImages, FaCar } from 'react-icons/fa';
import { Card } from '@material-tailwind/react';
import { CardContent } from '@mui/material';
 import { API_BASE_URL } from "../config/config";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const [userToken, setToken] = useState(() => {

    return JSON.parse(localStorage.getItem('userInfo')) || {};
  });

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [focusedField, setFocusedField] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

   const navigate = useNavigate();

     useEffect(() => {
       if (userToken.token) {
         navigate('/dashboard');
       }
     }, [navigate, userToken.token]);

  const handleTogglePassword = () => setShowPassword(!showPassword);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const { data } = await axios.post(
      `${API_BASE_URL}/login`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    const userInfo = {
      token: data.token,
      Emp_Id: data.employee.Emp_Id,
      employee: data.employee.Employee_Name,
      Email: data.employee.Email,
      Is_Employee: data.employee.Is_Employee,
      Emp_Category: data.employee.Emp_Category,
    };


    localStorage.setItem("userInfo", JSON.stringify(userInfo));
   navigate("/Modules", { state: { refresh: true } });
  } catch (error) {
    console.error("Login failed:", error.response?.data || error.message);
  } finally {
    setIsLoading(false);
  }
};


  
  const openModal = (type) => {
    setModalType(type);
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setModalType(null);
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          top: 0,
          left: 0,
          zIndex: -2,
        }}
      >
        <source src="/myHomeDashboard/Login/bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className='flex justify-between items-center'>
  <img
              src ="/myHomeDashboard/Login/my home logo.png"
                alt="Logo"
                className="h-12 w-12 rounded-full object-cover border-2 border-[#5F7161] absolute left-8 top-8"
              />
        
              
      </div>
           

      <div className="min-h-screen flex items-center justify-between px-2 lg:px-4">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

  <Card className="max-w-[240px] h-20 flex items-center justify-center rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 border border-violet-500" style={{ backgroundColor: "#C4B5FD" }}>
    <CardContent className="flex items-center space-x-4 p-0">
      <FaRegImages className="text-4xl text-violet-600" />
      <div className="h-10 w-[4px] bg-violet-600"></div>
      <h3 className="text-sm md:text-base lg:text-lg text-black font-bold">
        MHCPL EVENTS
      </h3>
    </CardContent>
  </Card>

  {/* Card 2 */}
  <Card className="max-w-[240px] h-20 flex items-center justify-center rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 border border-yellow-500" style={{ backgroundColor: "#FFDBAA" }}>
    <CardContent className="flex items-center space-x-4 p-0">
      <FaCar className="text-4xl text-yellow-700" />
      <div className="h-10 w-[4px] bg-yellow-700"></div>
      <h3 className="text-sm md:text-base lg:text-lg text-black font-bold">
        TRAVEL GRID
      </h3>
    </CardContent>
  </Card>

  {/* Card 3 */}
  {/* <Card className="max-w-[240px] h-20 flex items-center justify-center rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 border border-green-500" style={{ backgroundColor: "#D1FAE5" }}>
    <CardContent className="flex items-center space-x-4 p-0">
      <FaCar className="text-4xl text-green-700" />
      <div className="h-10 w-[4px] bg-green-700"></div>
      <h3 className="text-sm md:text-base lg:text-lg text-black font-bold">
        CARD 3
      </h3>
    </CardContent>
  </Card> */}


</div>

        {/* Center - Login Form */}
        <div className="flex justify-center flex-1 max-w-md mx-8">
          <div className="w-full">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative">
              {/* Logo at top-left */}
              <img
           
                 src="/myHomeDashboard/Login/chairman.png"
                alt="Logo"
                className="h-12 w-12 rounded-full object-cover border-2 border-[#5F7161] absolute left-8 top-8"
              />
              
              {/* Header avatar centered */}
              <div className="flex justify-center mt-6 mb-4">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg">
                  <User className="w-8 h-8 text-white" />
                </div>
              </div>
              
              {/* Form header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Sign In</h1>
                <p className="text-gray-600">Access your account securely</p>
              </div>
              
        <form onSubmit={handleSubmit}>
  <div className="h-full flex flex-col space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("username")}
                      onBlur={() => setFocusedField("")}
                      className={`w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-400 ${focusedField === "username" ? "ring-2 ring-purple-500" : ""}`}
                      placeholder="Enter your username"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField("")}
                      className={`w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-400 ${focusedField === "password" ? "ring-2 ring-purple-500" : ""}`}
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={handleTogglePassword}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
           
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold text-lg hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
                
                <div className="text-center">
                  <button className="text-purple-600 hover:text-purple-700 font-medium text-sm transition-colors duration-300">
                    Forgot your password?
                  </button>
                </div>
              </div>
        </form>
            
            </div>
          </div>
        </div>

        {/* Right Side - Video Content (Fully Right Aligned) */}
        <div className="hidden lg:flex flex-col space-y-6 w-[28rem] xl:w-[34rem]">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-3 border border-white/10 shadow-2xl h-[670px]">
         
              <div className="text-center">
                <h3 className=" text-white mb-2">WATCH OUR SERVICES IN ACTION</h3>
        
              </div>

              {/* Main Video */}
              <div className="relative group flex-1">
                <video
                  src="/myHomeDashboard/Login/v2.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button 
                    onClick={() => openModal('video')}
                    className="bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-all duration-300"
                  >
                    <Maximize2 className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              {/* Secondary Image/GIF */}
              <div className="relative flex-1 space-y-2 p-2">
      <h1 className="flex items-center justify-center text-md text-white text-center">
  WARM WISHES ON YOUR SPECIAL DAY
</h1>

                <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden">
                  <img
                    src="https://s-media-cache-ak0.pinimg.com/originals/8d/ee/a1/8deea1684d2e774d2a4e691decb07334.gif"
                    alt="Birthday"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 cursor-pointer" onClick={() => openModal('image')}>
                      <Play className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
         
          </div>
        </div>
      </div>

      {/* Mobile Right Side Content - Below Login Form */}
      <div className="lg:hidden px-4 pb-8">
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Platform Overview</h3>
              <p className="text-gray-300">See our platform in action</p>
            </div>

            {/* Main Video */}
            <div className="relative group">
              <video
                src="/myHomeDashboard/v2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-48 sm:h-64 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button 
                  onClick={() => openModal('video')}
                  className="bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-all duration-300"
                >
                  <Maximize2 className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Secondary Image/GIF */}
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden">
                <img
                  src="https://s-media-cache-ak0.pinimg.com/originals/8d/ee/a1/8deea1684d2e774d2a4e691decb07334.gif"
                  alt="Birthday"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent flex items-center justify-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 cursor-pointer" onClick={() => openModal('image')}>
                    <Play className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={closeModal}
              className="absolute -top-3  right- text-white text-3xl font-bold z-10 hover:text-gray-300 transition-colors"
            >
         <CircleX />
            </button>
            {modalType === 'image' && (
              <img
                src="https://s-media-cache-ak0.pinimg.com/originals/8d/ee/a1/8deea1684d2e774d2a4e691decb07334.gif"
                alt="Fullscreen"
                className="w-full h-[50vh] md:h-[70vh] object-contain rounded-xl"
              />
            )}
            {modalType === 'video' && (
              <video
                src="/myHomeDashboard/v2.mp4"
                autoPlay
                controls
                loop
                className="w-full h-[60vh] md:h-[80vh] object-contain rounded-xl"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;

