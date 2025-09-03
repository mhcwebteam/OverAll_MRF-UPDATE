import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Paper, TextField, InputAdornment, Select, Input, MenuItem } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import * as XLSX from "xlsx";


  const ManPowerHrList = () => 
  {
  const [searchText, setSearchText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState([]);
  const [rows, setRows] = useState([]);
  const [errors, setErrors] = useState({});
  const [historyData,setHistoryData]=useState([]);
  console.log(historyData);
  const [modalChildCaseId,setModalChildCaseId]=useState('');
  const [paginationModel, setPaginationModel] = useState({pageSize:5,page:0});
  const location       = useLocation();
  const navigate       = useNavigate();
  const [open,setOpen] = useState(false);
  const [userToken]    = useState(() => JSON.parse(localStorage.getItem('userInfo')) || {});
  const statusOptions  = ['WIP','Joined','Transfer','Reverted'];
  const [transfer,setTransfer] = useState(false);
  const [desgList, setDesgList] = useState([]);
  const [plantCodes,setPlantCodes]=useState([]);
  const [empDepartDesign,setempData]=useState([]);
  const [mhcemps,setMHCEmployees]=useState([]);

const [modlData, setModlData] = useState(null);
useEffect(() => {
  const matched = data.filter((dt) => dt.CHILD_CASEID === modalChildCaseId);
  if (matched) 
{
    setModlData(matched[0]);
  }
}, [modalChildCaseId, data]);

//Exporting in the Excel Sheet here -----------------
const exportToExcel = () => {
  if (!filteredHistory.length) return;

  const tableData = filteredHistory.map((hist, index) => ({
    "S.No": index + 1,
    "Status": hist.status,
    "EMPID": hist.EMPID,
    "Current Plant": hist.Current_Plant,
    "Plant": hist.Plant,
    "Current Designation": hist.current_designation,
    "Designation": hist.Design,
    "Transfer Date": hist.Transfer_Date,
    "Updated By": hist.updated_by,
    "Updated Date": hist.updated_date,
    "Remarks": hist.Remarks
  }));
  const worksheet = XLSX.utils.json_to_sheet(tableData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "MRF History");
  XLSX.writeFile(workbook, "MRF_History.xlsx");
};
const [filters, setFilters] = useState({
    status: "",
    EMPID: "",
    Current_Plant: "",
    Plant: "",
    current_designation: "",
    Design: "",
    Transfer_Date: "",
    updated_by: "",
    updated_date: "",
    Remarks: "",
  });
useEffect(() => {
  const fetchData = async () => {
    try 
    {
      // Fetch departments and designations
      const deptResponse = await axios.get('http://127.0.0.1:8000/api/dept', {
        headers: 
        {
          Accept: 'application/json',
          Authorization: `Bearer ${userToken.token}`,
        },
      });
      const designations = deptResponse.data.designations;
      setDesgList(designations);
      // Fetch plant codes
      const plantResponse = await fetch('http://mhcphp.myhomeconstructions.com:8084/inactive/phPAPI/plant_api', {
        method: "GET",
      });
      const plantData = await plantResponse.json(); // Convert to JSON
      setPlantCodes(plantData); // Set the plant codes if needed
    } 
    catch (error) 
    {
      console.error('Error fetching data:', error);
    }
  };
  fetchData();
  const mhcemployees=async()=>{
    try{
      const emplResponseData = await fetch('http://mhcphp.myhomeconstructions.com:8084/inactive/phPAPI/fetch_all_employees.php',{
        method:"GET",
      })
     const emplResponseData1 = await emplResponseData.json();
     setMHCEmployees(emplResponseData1)
    }catch(err){
      console.err("Error In Fetching MHC Employees");
    }
  }
   mhcemployees();
}, []);
const empDetailsEmpId =async(emp_id)=>{
   const getempIdDetails=await fetch(`http://mhcphp.myhomeconstructions.com:8084/inactive/phPAPI/get_empdetails.php?uid=${emp_id}`,{
    method:"GET"
  })
  const jsonempData=await getempIdDetails.json();
  setempData(jsonempData.user);
}
const InputBlock = ({ label, type = "text", required, value, onChange, disabled, error, readOnly }) => (
  <div>
    <label className="block mb-1 font-medium">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      value={value || ''}
      onChange={onChange}
      readOnly={readOnly}
      disabled={disabled}
      className={`w-full border ${error ? 'border-red-500' : 'border-gray-300'} bg-gray-50 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);
const SelectBlock = ({ label, required, value, onChange, disabled, error, options }) => (
  <div>
    <label className="block mb-1 font-medium">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`w-full border ${error ? 'border-red-500' : 'border-gray-300'} bg-gray-50 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100`}
    >
      <option value="" disabled>Select {label}</option>
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);
  const handleFieldChange = (id, field, newValue) => 
  {
    const updatedRows = rows.map((row) =>
      row.id === id ? {...row,[field]:newValue} : row
    );
    setRows(updatedRows);
  };
 const [form,setForm] = useState({
      status      : '',
      prevPlant   : '',
      EMPID       : '',
      currPlant   : '',
      designation : '',
      transferDate: '',
      currentDate : '',
      joinDate:"",
      depat:"",
      comments    : ''
    });
  const handleSubmit = (e) => 
  {
    e.preventDefault();
    if(form.empty())
    {
      return;
    }
    console.log('Submitted data:', form);
    setTransfer(false); // if you want to close dialog after submit
  };
const fetchData = async () => 
{
    try 
    {
      const response = await axios.get('http://127.0.0.1:8000/api/hr_requisition_list', 
      {
        headers: 
        {
          "Content-Type": "application/json",
           Accept       : 'application/json',
           Authorization: `Bearer ${userToken.token}`
        }
      });
      const responseData = response.data.data || [];
      const rowsWithId   = responseData.map((row, index) =>({
        ...row,
        id: row.CHILD_CASEID || `row_${index}` // ✅ Ensure unique ID
      }));
      setData(rowsWithId);
      setRows(rowsWithId);
    } 
    catch (error) 
    {
      console.error("Error fetching data:",error);
    }
  };
  const statusHistoryTable = async(child_caseId) =>
  {
    try
    {
        const statusData = await fetch('http://127.0.0.1:8000/api/mrf_status_history',
        {
          method:"POST",
          headers:
          {
            "Content-Type" : "application/json",
            "Accept"       : "application/json",
             Authorization :  `Bearer ${userToken.token}`
          },  
          body             : JSON.stringify({childCaseId:child_caseId})
        })
       const historyData = await statusData.json();
       setHistoryData(historyData.Mrfdata);
       if(historyData.success)
       {
        setOpen(!open)
       }
    }
    catch(err)
    {
      console.err("Error In getting Data----");
    }
  }

  useEffect(() => 
  {
    setTimeout(() => 
    {
      fetchData();
    }, 1000);
  }, []);

  useEffect(() => 
  {
    if (location.state?.refresh) fetchData();
  }, [location]);

  useEffect(() => 
  {
     if (!userToken.token) navigate('/');
  }, [navigate, userToken?.token]);

const validateForm = () => 
{
  const newErrors = {};
  if (!form.status) 
  {
    newErrors.status = 'Please Select Status';
  }
  if (form.status === 'Joined') 
  {
    if (!form.EMPID?.trim())    newErrors.EMPID    = 'Please Enter EMP_ID';
    if (!form.joinDate?.trim()) newErrors.joinDate = 'Please Enter Joined Date';
  }
  if (form.status === 'WIP') 
  {
    if (!form.extendedDate) newErrors.extendedDate = 'Please Select Extended Date';
  }
  if(form.status){
    if (!form.comments?.trim()) newErrors.comments       = 'Please Enter Comments';
 if (form.status === 'Transfer') 
  {
    if (!form.EMPID?.trim()) newErrors.EMPID             = 'Please Enter EMP_ID';
    if (!form.currPlant) newErrors.currPlant             = 'Please Enter Current Plant';
    if (!form.transferDate) newErrors.transferDate       = 'Please Select Transfer Date';
  }
  }
 
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleButtonClick = async () => 
 {
  if(!validateForm()) return;
  try 
  {
    const rowData = rows.find(row => row.CHILD_CASEID === modalChildCaseId);
    if (!rowData) 
    {
      Swal.fire('Error', 'Row data not found.', 'error');
      return;
    }
    const payload = 
    {
      CASEID: rowData.CHILD_CASEID,
      STATUS: form.status,
      EMPID:  form.status === 'Transfer'   ? form.EMPID : form.status === 'Joined'? form.EMPID:null,
      Raiser_Date: form.status === 'WIP'   ? form.raiserDate : null,
      Extended_Date: form.status === 'WIP' ? form.extendedDate : null,
      Remarks: form.comments,
      JoinDate:form.joinDate,
      Current_dept:rowData.DEPT,
      Current_Designation: rowData.MANPOWER_DESG,
      Current_Plant: rowData.PLANT,
      Transfer_Date: form.status === 'Transfer' ?  form.transferDate : null,
      Plant: form.status === 'Transfer'         ?  form.currPlant : null , 
      Designation:form.status === 'Transfer'    ?  empDepartDesign.designation:form.status === 'Joined' ? form.designation:null,
      Department:form.status === 'Transfer'     ?  empDepartDesign.dept:form.status === 'Joined' ? form.depat:null
    };
    const response = await axios.post('http://127.0.0.1:8000/api/hr_status_update_history', payload, {
      headers: 
      {
         'Content-Type': 'application/json',
         Accept        : 'application/json',
         Authorization : `Bearer ${userToken.token}`,
      },
    });
    Swal.fire('Success', response.data.message || 'Row submitted Successfully!', 'success');
    navigate('/ManpowerUploadList');
    setTransfer(false);
    fetchData();
    // Reset form
    setForm({
      status: '',
      prevPlant: '',
      EMPID: '',
      currPlant: '',
      designation: '',
      transferDate: '',
      currentDate: '',
      extendedDate: '',  // 👈 Added this line
      joinDate:"",
      depat: '',
      comments: '',
    });
  } 
  catch (error) 
  {
    console.error('Submit error:', error);
    Swal.fire('Error', 'Failed to submit row.', 'error');
  }
};
  const filteredData = useMemo(() => 
  {
    if (!searchText) return rows;
    const search = searchText.toLowerCase();
    return rows.filter(row =>
      Object.entries(row).some(([key, value]) =>
        typeof value === 'string' && value.toLowerCase().includes(search)
      )
    );
  }, [rows, searchText]);

  //<<<<<<<<<<<<<<>>----------Modal-----Filter-----Here---------->>>>>>>>>>>>>>>>
 const handleFilterChange = (key, value) => 
  {
    setFilters({...filters,[key]:value});
  };

const filteredHistory = Array.isArray(historyData)
  ? historyData.filter((hist) => {
      return (
          (hist.status ?? "").toLowerCase().includes((filters.status ?? "").toLowerCase()) &&
          (hist.EMPID ?? "").toLowerCase().includes((filters.EMPID ?? "").toLowerCase()) &&
          (hist.Current_Plant ?? "").toLowerCase().includes((filters.Current_Plant ?? "").toLowerCase()) &&
          (hist.Plant ?? "").toLowerCase().includes((filters.Plant ?? "").toLowerCase()) &&
          (hist.current_designation ?? "").toLowerCase().includes((filters.current_designation ?? "").toLowerCase()) &&
          (hist.Design ?? "").toLowerCase().includes((filters.Design ?? "").toLowerCase()) &&
          (hist.Transfer_Date ?? "").toLowerCase().includes((filters.Transfer_Date ?? "").toLowerCase()) &&
          (hist.updated_by ?? "").toLowerCase().includes((filters.updated_by ?? "").toLowerCase()) &&
          (hist.updated_date ?? "").toLowerCase().includes((filters.updated_date ?? "").toLowerCase()) &&
          (hist.Remarks ?? "").toLowerCase().includes((filters.Remarks ?? "").toLowerCase())
      );
    })
  : [];
  const columns = 
  [
    {
      field: 'SNO',
      headerName: 'S.NO',
      flex: 0.5,
      minWidth: 80,
      sortable: false,
      filterable: false,
      renderCell: (params) => 
      {
        const index    = params.api.getRowIndexRelativeToVisibleRows(params.id);
        const pageSize = paginationModel.pageSize;
        const page     = paginationModel.page;
        return page * pageSize + index + 1;
      },
    },
    { field: 'PLANT', headerName: 'PLANT', flex: 1, minWidth: 120          },
    { field: 'CHILD_CASEID', headerName: 'CASE ID', flex: 1, minWidth: 120 },
    { field: 'DEPT', headerName: 'DEPT', flex: 1, minWidth: 120            },
    {
      field: 'MANPOWER_DESG',
      headerName: 'MANPOWER_DESG',
      flex: 1.2,
      minWidth: 140,
    },
    {
      field: 'STATUS',
      headerName: 'STATUS',
      flex: 1.2,
      minWidth: 140,
      
    },
    {
      field     : 'EMPID',
      headerName: 'EMPID',
      flex      : 1.2,
      minWidth  : 140,
    },
    {
      field     : 'REMARKS',
      headerName: 'REMARK',
      flex      : 1.2,
      minWidth  : 140,
    },
    {
      field     : 'btn',
      headerName: 'BUTTON',
      flex      : 1,
      minWidth  : 200,
      renderCell: (params) => 
      {
        const {CHILD_CASEID}   =       params.row;
        const handleClick      = () => 
        {
        setTransfer(!transfer);
        setModalChildCaseId(CHILD_CASEID);
        }
        const MrfStatusHistory = () => statusHistoryTable(CHILD_CASEID);
        return (
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            height: '100%',
            width: '100%',
          }}>
            <Box sx={{
              borderRadius     : '5px',
              backgroundColor  : '#007bff',
              color            : 'white',
              fontWeight       : 'bold',
              width            : '100px',
              height           : '24px',
              display          : 'flex',
              alignItems       : 'center',
              justifyContent   : 'center',
              fontSize         : '12px',
              marginRight      :"5px",
              cursor           : 'pointer',
              transition       : 'background-color 0.3s ease',
              '&:hover'        : 
              {
                backgroundColor : '#0056b3',
              },
              '&:focus'         : 
              {         
                outline         : 'none',
              }
            }} onClick={handleClick}>
              ChangeStatus
            </Box>
{/*--------------------------------------------History Button Here---------------------------------------*/}
             <Box sx={{
              borderRadius: '5px',
              backgroundColor: '#007bff',
              color: 'white',
              fontWeight: 'bold',
              width: '100px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
              '&:hover': 
              {
                backgroundColor: '#0056b3',
              },
              '&:focus': 
              {
                outline: 'none',
              }
            }} onClick={MrfStatusHistory}>
              History
            </Box>
          </Box>
        );
      }
    },
  ];
  return (
<>
{/*-------------------------------------History Modal with Filters in Table---------------------------------------*/}
<Dialog open={open} handler={setOpen} size="xl" className="rounded-3xl shadow-2xl border-0 backdrop-blur-sm bg-white/95">
  {/* Animated Header */}
  <DialogHeader className="p-0 rounded-t-3xl overflow-hidden">
    <div className="relative w-full bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 px-8 py-6">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-pink-600/20 animate-pulse"></div>
      
      <div className="relative flex items-center justify-between">
        {/* Enhanced Title with Icon */}
        <div className="flex items-center space-x-4">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-inter tracking-wide">
              MRF Status Dashboard
            </h3>
            <p className="text-white/80 text-xs font-medium">
              Case ID: {historyData[0]?.child_caseid || 'N/A'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Enhanced Download Button */}
          <button
            onClick={exportToExcel}
            className="group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 flex items-center space-x-2"
          >
            <svg className="w-4 h-4 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span className="text-xs">Export Excel</span>
          </button>
          
          {/* Animated Close Button */}
          <button
            onClick={() => {
              setFilters(prev => ({
                ...prev,
                status: "",
                EMPID: "",
                Current_Plant: "",
              }));
              setOpen(false);
            }}
            className="group text-white hover:text-red-200 hover:bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center text-2xl font-bold transition-all duration-300 hover:rotate-90 hover:scale-110"
          >
            <span className="group-hover:animate-spin">×</span>
          </button>
        </div>
      </div>
    </div>
  </DialogHeader>

  {/* Enhanced Table Container */}
  <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 min-h-[400px]">
    {/* Filter Stats Bar */}
    <div className="px-8 py-4 bg-white/60 backdrop-blur-sm border-b border-white/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
            Total Records: {historyData.length}
          </div>
          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
            Filtered: {historyData.filter((row) =>
              (!filters.EMPID || row.EMPID?.toString().includes(filters.EMPID)) &&
              (!filters.Current_Plant || row.Current_Plant?.toString().includes(filters.Current_Plant)) &&
              (!filters.status || row.status === filters.status)
            ).length}
          </div>
        </div>
        
        {/* Quick Clear Filters */}
        {(filters.EMPID || filters.Current_Plant || filters.status) && (
          <button
            onClick={() => setFilters({ EMPID: "", Current_Plant: "", status: "" })}
            className="text-red-600 hover:text-red-800 text-sm font-medium hover:bg-red-50 px-3 py-1 rounded-lg transition-all duration-200"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </div>
    
    <div className="p-8 overflow-hidden">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/20">
        <div className="overflow-x-auto max-h-96 scrollbar-thin scrollbar-thumb-gradient scrollbar-track-transparent">
          <table className="w-full border-collapse">
            
            {/* Enhanced Header Row */}
            <thead className="bg-gradient-to-r from-slate-800 via-gray-800 to-slate-800 text-white sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 text-left font-semibold border-r border-gray-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">#</span>
                    <span>Index</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-semibold border-r border-gray-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Employee ID</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-semibold border-r border-gray-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Current Plant</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-semibold border-r border-gray-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Status</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Date</span>
                  </div>
                </th>
              </tr>
            </thead>
            
            {/* Enhanced Filter Row */}
            <thead className="bg-gradient-to-r from-indigo-50 via-blue-50 to-purple-50 sticky top-12 z-10">
              <tr className="shadow-sm">
                <th className="px-3 py-2 border-r border-gray-200"></th>
                <th className="px-3 py-2 border-r border-gray-200">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="🔍 Search EMPID..."
                      value={filters.EMPID}
                      onChange={(e) =>
                        setFilters(prev => ({ ...prev, EMPID: e.target.value }))
                      }
                      className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-xs focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/50 transition-all duration-300 bg-white/80 backdrop-blur-sm placeholder-gray-500"
                    />
                  </div>
                </th>
                <th className="px-4 py-3 border-r border-gray-200">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="🏭 Filter Plant..."
                      value={filters.Current_Plant}
                      onChange={(e) =>
                        setFilters(prev => ({ ...prev, Current_Plant: e.target.value }))
                      }
                      className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-xs focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/50 transition-all duration-300 bg-white/80 backdrop-blur-sm placeholder-gray-500"
                    />
                  </div>
                </th>
                <th className="px-4 py-3 border-r border-gray-200">
                  <select
                    value={filters.status}
                    onChange={(e) =>
                      setFilters(prev => ({ ...prev, status: e.target.value }))
                    }
                    className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-xs focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/50 transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  >
                    <option value="">📊 All Status</option>
                    <option value="WIP">🔄 WIP</option>
                    <option value="Joined">✅ Joined</option>
                    <option value="Transfer">🔄 Transfer</option>
                    <option value="Reverted">❌ Reverted</option>
                  </select>
                </th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            
            {/* Enhanced Data Rows */}
            <tbody className="bg-white/50 backdrop-blur-sm divide-y divide-gray-100">
              {historyData
                .filter((row) =>
                  (!filters.EMPID || row.EMPID?.toString().includes(filters.EMPID)) &&
                  (!filters.Current_Plant || row.Current_Plant?.toString().includes(filters.Current_Plant)) &&
                  (!filters.status || row.status === filters.status)
                )
                .map((row, index) => (
                  <tr key={index} className="group hover:bg-gradient-to-r hover:from-indigo-50 hover:via-blue-50 hover:to-purple-50 transition-all duration-300 hover:shadow-md hover:scale-[1.01] transform">
                    <td className="px-4 py-3 text-gray-700 font-medium border-r border-gray-100 group-hover:text-indigo-600">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-800 font-semibold border-r border-gray-100 group-hover:text-indigo-700">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                        <span className="font-mono text-sm">{row.EMPID}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700 border-r border-gray-100 group-hover:text-gray-800">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                        <span className="font-medium text-sm">{row.Current_Plant}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-r border-gray-100">
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg transition-all duration-200 group-hover:scale-105 ${
                          row.status === 'Joined' ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white' :
                          row.status === 'WIP' ? 'bg-gradient-to-r from-blue-400 to-indigo-500 text-white' :
                          row.status === 'Transfer' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white' :
                          row.status === 'Reverted' ? 'bg-gradient-to-r from-red-400 to-rose-500 text-white' :
                          'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
                        }`}>
                          {row.status === 'Joined' && '✅ '}
                          {row.status === 'WIP' && '🔄 '}
                          {row.status === 'Transfer' && '🔄 '}
                          {row.status === 'Reverted' && '❌ '}
                          {row.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 font-mono text-xs group-hover:text-gray-800">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                        <span className="bg-gray-100 px-2 py-1 rounded-lg group-hover:bg-gray-200 transition-colors">{row.date}</span>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          
          {/* Enhanced Empty State */}
          {historyData.filter((row) =>
            (!filters.EMPID || row.EMPID?.toString().includes(filters.EMPID)) &&
            (!filters.Current_Plant || row.Current_Plant?.toString().includes(filters.Current_Plant)) &&
            (!filters.status || row.status === filters.status)
          ).length === 0 && (
            <div className="text-center py-20 bg-gradient-to-br from-gray-50 to-blue-50">
              <div className="text-8xl mb-6 animate-bounce">📋</div>
              <h3 className="text-gray-600 text-lg font-bold mb-2">No records found</h3>
              <p className="text-gray-400 text-sm mb-6">Try adjusting your search filters</p>
              <button
                onClick={() => setFilters({ EMPID: "", Current_Plant: "", status: "" })}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 transform hover:-translate-y-1"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>

  {/* Enhanced Footer */}
  <DialogFooter className="border-t-2 border-gray-100 px-8 py-6 bg-gradient-to-r from-gray-50 via-white to-gray-50 rounded-b-3xl">
    <div className="flex justify-between items-center w-full">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 text-xs text-gray-600">
          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-pulse"></div>
          <span className="font-medium">
            Showing <span className="font-bold text-indigo-600">
              {historyData.filter((row) =>
                (!filters.EMPID || row.EMPID?.toString().includes(filters.EMPID)) &&
                (!filters.Current_Plant || row.Current_Plant?.toString().includes(filters.Current_Plant)) &&
                (!filters.status || row.status === filters.status)
              ).length}
            </span> of <span className="font-bold text-gray-800">{historyData.length}</span> records
          </span>
        </div>
        
        {/* Status Distribution */}
        <div className="flex items-center space-x-4 text-xs">
          {['Joined', 'WIP', 'Transfer', 'Reverted'].map((status) => {
            const count = historyData.filter(row => row.status === status).length;
            const colors = {
              'Joined': 'bg-green-100 text-green-800',
              'WIP': 'bg-blue-100 text-blue-800',
              'Transfer': 'bg-orange-100 text-orange-800',
              'Reverted': 'bg-red-100 text-red-800'
            };
            return count > 0 ? (
              <span key={status} className={`px-2 py-1 rounded-full font-semibold ${colors[status]}`}>
                {status}: {count}
              </span>
            ) : null;
          })}
        </div>
      </div>
      
      <Button
        variant="text"
        color="red"
        onClick={() => {
          setFilters(prev => ({
            ...prev,
            EMPID: "",
            Current_Plant: "",
          }));
          setOpen(false);
        }}
        className="group font-bold hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 text-red-600 hover:text-red-700 font-inter px-8 py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg border-2 border-transparent hover:border-red-200"
      >
        <span className="group-hover:scale-110 transition-transform duration-200">Close</span>
      </Button>
    </div>
  </DialogFooter>
</Dialog>
{/************************---------------Transfer Modal here---------------*********************/}
<Dialog open={transfer} handler={setTransfer} size="md" className="rounded-2xl shadow-xl">
  <DialogHeader className="p-0 rounded-t-2xl overflow-hidden">
  <div className="relative w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-4 py-2">
    <h2 className="text-center text-base font-semibold text-white font-inter">
      {modlData ? `MRF Transfer Status - (${modlData.CASEID})` : 'Loading...'}
    </h2>
    <button
      onClick={() => setTransfer(false)}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-red-300 text-3xl font-bold leading-none focus:outline-none"
      aria-label="Close"
    >
      &times;
    </button>
  </div>
</DialogHeader>
  <DialogBody className="bg-slate-50 px-4 py-4">
    <div className="shadow-md border border-gray-200 rounded-lg p-4   bg-gradient-to-br from-blue-100 via-slate-50 to-indigo-100">
     <form className="space-y-4 text-sm text-gray-800">
      <div className="grid grid-cols-12 gap-3">
        {/* Previous Plant Code */}
        <div className="col-span-12 md:col-span-3">
          <label className="block mb-1 font-bold text-blue-700 text-xs">Current PLANT CODE</label>
          <input
            type="text"
            readOnly
            value={modlData?.PLANT || ''}
            className="w-full font-medium bg-gray-50 border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>
          {/*===Current Department--*/}
        <div className="col-span-12 md:col-span-3">
          <label className="block mb-1 font-bold text-blue-700 text-xs">Current Department</label>
          <input
            type="text"
            readOnly
            value={modlData?.DEPT || ''} 
            className="w-full bg-gray-50 border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Current Designation */}
        <div className="col-span-12 md:col-span-3">
          <label className="block mb-1 font-bold text-blue-700 text-xs">Current PLANT DESGN</label>
          <input
            type="text"
            readOnly
            value={modlData?.MANPOWER_DESG || ''}
            className="w-full bg-gray-50 border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Status */}
        <div className="col-span-12 md:col-span-3">
          <label className="block mb-1 font-bold text-blue-700 text-xs">Status <span className="text-red-500">*</span></label>
          <select
            value={form.status}
            onChange={(e) => setForm({...form, status: e.target.value })}
            className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            <option value="" disabled>Select Status</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          {errors.status && <p className="text-red-500 font-medium text-xs mt-1">{errors.status}</p>}
        </div>
        {/*Reverted to */}
        {
           form.status=="Reverted" && (
            <div className="col-span-12 md:col-span-3">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Reverted To</label>
            <input
              type="text"
              readOnly
              value={modlData?.RAISER || ''}
              className="w-full bg-gray-50 border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
           )
        }
      {/* Current Plant */}
    {form.status=="Transfer" && (
        <div className="col-span-12 md:col-span-3">
          <label className="block mb-1 font-bold text-blue-700 text-xs"> Plant {(form.status === 'Transfer') && <span className="text-red-500">*</span>}</label>
          <select
                value     = {form.currPlant}
                onChange  = {(e) => setForm({...form,currPlant:e.target.value})}
                disabled  = {form.status !== 'Transfer'}
                className ="w-full bg-white border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-100"
                >
              <option value="" disabled>Select Plant</option>
              {
                plantCodes.map((plant)=>
                (
                  <option value={plant.PLANT_NAME}>{plant.PLANT_NAME}</option>
                ))
              }
          </select>
          {errors.currPlant && <p className="text-red-500 font-medium text-xs mt-1">{errors.currPlant}</p>}
        </div>
        )
      }
        {/* EMP ID */}
      {form.status !== 'WIP' && form.status !== 'Reverted' && (
        <div className="col-span-12 md:col-span-3">
          <label className="block mb-1 font-bold text-blue-700 text-xs">
            EMP ID {(form.status === 'Joined' || form.status === 'Transfer') && <span className="text-red-500">*</span>}
          </label>
          {form.status === 'Joined' ? (
            <input
              type="text"
              value={form.EMPID}
              onChange={(e) => setForm({ ...form, EMPID: e.target.value })}
              className="w-full bg-white border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          ) : (
            <select
              value={form.EMPID}
              onChange={(e) => {
                setForm({ ...form, EMPID: e.target.value });
                empDetailsEmpId(e.target.value); // This should update empDepartDesign.dept and empDepartDesign.designation accordingly
              }}
              className="w-full bg-white border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-100"
            >
              <option value="" disabled>Select EMPID</option>
              {mhcemps.map((emp) => (
                <option key={emp.EMP_ID} value={emp.EMP_ID}>
                  {`${emp.EMP_ID}-${emp.EMP_NAME}`}
                </option>
              ))}
            </select>
          )}
          {errors.EMPID && <p className="text-red-500 font-medium text-xs mt-1">{errors.EMPID}</p>}
        </div>
       )}
{/* Department */}
{(form.status === 'Transfer' || form.status === 'Joined') && (
  <div className="col-span-12 md:col-span-3">
    <label className="block mb-1 font-bold text-blue-700 text-xs">
      Department {form.status === 'Transfer' && <span className="text-red-500">*</span>}
    </label>
    <input
      type="text"
      value={empDepartDesign.dept}
      onChange={(e) => setForm({ ...form, depat: e.target.value })}
      disabled={form.status !== 'Joined'}  // Enabled only for Joined, disabled otherwise
      className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-100"
    />
    {errors.depat && <p className="text-red-500 font-medium text-xs mt-1">{errors.depat}</p>}
  </div>
)}

{/* Designation */}
{(form.status === 'Transfer' || form.status === 'Joined') && (
  <div className="col-span-12 md:col-span-3">
    <label className="block mb-1 font-bold text-blue-700 text-xs">
      Designation {form.status === 'Transfer' && <span className="text-red-500">*</span>}
    </label>
    <input
      type="text"
      value={empDepartDesign.designation}
      onChange={(e) => setForm({ ...form, designation: e.target.value })}
      disabled={form.status !== 'Joined'}  // Enabled only for Joined, disabled otherwise
      className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-100"
    />
    {errors.designation && <p className="text-red-500 font-medium text-xs mt-1">{errors.designation}</p>}
  </div>
)}
        {/* Transfer Date */}
        {
          form.status==="Transfer" &&(
            <div className="col-span-12 md:col-span-3">
              <label className="block mb-1 font-bold text-blue-700 text-xs">Transfer Date {(form.status === 'Transfer') && <span className="text-red-500">*</span>}</label>
              <input
                type="date"  
                max={new Date().toISOString().split('T')[0]} // This disables future dates
                value={form.transferDate}
                onChange={(e) => setForm({ ...form,transferDate: e.target.value })}
                disabled={form.status !== 'Transfer'}
                className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-100"
              />
              {errors.transferDate && <p className="text-red-500 font-medium text-xs mt-1">{errors.transferDate}</p>}
            </div>
          )
        }
       {
          form.status==="Joined" &&(
            <div className="col-span-12 md:col-span-3">
              <label className="block mb-1 font-bold text-blue-700 text-xs">Joined Date {(form.status === 'Joined') && <span className="text-red-500">*</span>}</label>
              <input
                type="date"  
                max={new Date().toISOString().split('T')[0]} // This disables future dates
                value={form.joinDate}
                onChange={(e) => setForm({...form,joinDate: e.target.value })}
                disabled={form.status !== 'Joined'}
                className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none disabled:bg-gray-100"
              />
              {errors.joinDate && <p className="text-red-500 font-medium text-xs mt-1">{errors.joinDate}</p>}
            </div>
          )
        }
     {/* Raiser Date (Auto-filled) */}
        {form.status === 'WIP' && (
          <div className="col-span-12 md:col-span-3">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Required Date</label>
            <input
              type="date"
              value={modlData?.REQ_BY_DT|| ''} 
              readOnly
              className="w-full bg-gray-100 font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
        )}

        {/* Extended Date (Enable on WIP) */}
        {form.status === 'WIP' && (
          <div className="col-span-12 md:col-span-3">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Extended Date <span className="text-red-500">*</span></label>
            <input
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={form.extendedDate}
              onChange={(e) => setForm({ ...form, extendedDate: e.target.value })}
              className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.extendedDate && <p className="text-red-500 font-medium text-xs mt-1">{errors.extendedDate}</p>}
          </div>
        )}
      </div>
  {/* Comments */}
  
  <div>
    <label className="block mb-1 font-bold text-blue-700 text-xs">
      Comments {form.status && <span className="text-red-500">*</span>}
    </label>
    <textarea
      rows="2"
      value={form.comments}
      onChange={(e) => setForm({...form,comments: e.target.value})}
      className="w-full bg-white border font-medium border-gray-300 rounded-md px-1 py-1 text-xs resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"></textarea>
    {errors.comments && <p className="text-red-500 font-medium text-xs mt-1">{errors.comments}</p>}
  </div>
</form>
    </div>
  </DialogBody>

  <DialogFooter className="bg-gray-50 px-4 py-2 rounded-b-xl flex justify-end gap-3">
  <Button
    type="button"
    onClick={handleButtonClick}
    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1.5 rounded-md font-medium"
  >
    {form.status === 'Transfer' ?'Transfer': form.status === 'Reverted'? "Revert":"Save"}
  </Button>
  <Button
    onClick={() => setTransfer(false)}
    className="bg-gray-200 hover:bg-gray-300 text-sm text-gray-800 px-4 py-1.5 rounded-md font-medium">
    Close
  </Button>
  </DialogFooter>
</Dialog>

  <Paper sx={{
    width: '100%',
    padding: 2,
    border: '1px solid gray',
    borderRadius: '8px',
  }}>
    <Box sx={{ mb: 2, width: '70%' }}>
      <TextField
        variant="outlined"
        size="small"
        placeholder="Search..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#8e7ad5' }} />
            </InputAdornment>
          ),
        }}
      />
    </Box>;

    <Box sx={{ width: '100%', height: '100%', borderRadius: '10px' }}>
      <DataGrid
        rows={filteredData}
        columns={columns}
        getRowId={(row) => row.id}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[5, 10, 20]}
        autoHeight={false}
        rowHeight={50}
        columnHeaderHeight={50}
        sx={{
          width: '100%',
          height: '80%',
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#CDC1FF',
          },
          '& .MuiDataGrid-columnHeader': {
            backgroundColor: '#CDC1FF',
            fontWeight: 'bold',
          },
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 'bold',
            color: '#000',
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor: '#f0f9ff',
          },
          '& .even-row': {
            backgroundColor: '#F2F2F2',
          },
          fontSize: '13px',
          color: 'black',
        }}
      />
    </Box>
  </Paper>
    </>
  )
};
export default ManPowerHrList;
