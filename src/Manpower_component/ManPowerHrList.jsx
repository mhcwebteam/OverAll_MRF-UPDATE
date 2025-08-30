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
    if (!form.EMPID?.trim()) newErrors.EMPID = 'Please Enter EMP_ID';
  }
  if (form.status === 'WIP') 
  {
    if (!form.extendedDate) newErrors.extendedDate = 'Please Select Extended Date';
  }
  if (form.status === 'Transfer') 
  {
    if (!form.EMPID?.trim()) newErrors.EMPID             = 'Please Enter EMP_ID';
    if (!form.currPlant) newErrors.currPlant             = 'Please Enter Current Plant';
    if (!form.transferDate) newErrors.transferDate       = 'Please Select Transfer Date';
    if (!form.comments?.trim()) newErrors.comments       = 'Please Enter Comments';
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
 {/*-------------------------------------History Modal here data in Table here ---------------------------------------*/}
<Dialog open={open} handler={setOpen} size="lg" className="rounded-2xl shadow-xl">
 <DialogHeader className="p-0 rounded-t-2xl overflow-hidden">
      <div className="relative w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-4 py-2 flex items-center justify-between">
        {/* Title */}
        <h3 className="text-lg font-semibold text-white font-inter">
          {`MRF Status - (${historyData[0]?.child_caseid || ''})`}
        </h3>
        {/* Download Button */}
        <button
          onClick={exportToExcel}
          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-medium mr-2"
        >
          ⬇ Download Excel
        </button>
        {/* Close Button */}
        <button
            onClick={() => {
              //Reset EMPID and Current_Plant filters to 'All' (empty string)
                setFilters(prev => ({
                  ...prev,
                  status:"",
                  EMPID: "",
                  Current_Plant: "",
                }));
              //Close the modal
              setOpen(false);
            }}
          className="text-white hover:text-red-200 text-3xl font-bold leading-none focus:outline-none">
          &times;
        </button>
      </div>
    </DialogHeader>
 
  <DialogFooter className="border-t border-gray-200 px-1 py-2 bg-gray-50 rounded-b-2xl">
   <Button
      variant="text"
      color="red"
      onClick={() => {
        //Reset EMPID and Current_Plant filters to 'All' (empty string)
          setFilters(prev=>({
            ...prev            ,
            EMPID         : "" ,
            Current_Plant : "" ,
          }));
        setOpen(false);
      }}
      className="font-semibold hover:bg-red-100 text-red-600 font-inter">
      Close
    </Button>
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
            onChange={(e) => setForm({ ...form, status: e.target.value })}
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
              {errors.Joined && <p className="text-red-500 font-medium text-xs mt-1">{errors.Joined}</p>}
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
      Comments {form.status === 'Transfer' && <span className="text-red-500">*</span>}
    </label>
    <textarea
      rows="2"
      value={form.comments}
      onChange={(e) => setForm({ ...form, comments: e.target.value})}
      className="w-full bg-white border font-medium border-gray-300 rounded-md px-2 py-1.5 text-xs resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
    ></textarea>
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
