import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import { Link,useLocation,useNavigate } from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';
import '../assets/styles/style.css';
import 'sweetalert2/dist/sweetalert2.min.css';
import { DataGrid } from '@mui/x-data-grid';
import Swal from 'sweetalert2';
import {  Box, Paper, TextField, InputAdornment, Select, Input, MenuItem } from '@mui/material';
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
const MrfUploadList = () => 
{
    const [userToken,setUserToken] = useState(()=>
    {
        return JSON.parse(localStorage.getItem('userInfo'))||{};
    })
    const [transfer,setTransfer] = useState(false);
    const [form, setForm] = useState({
      status: '',               // e.g., 'Transfer', 'Joined', 'Reverted', etc.
      designation: '',          // Only shown for Transfer/Joined
      emp_name: '',             // Emp_Name
      plant_code: '',           // Plant_code
      total_requirement: '',    // Total_Requirement
      availability: '',         // Availability
      actual_requirement: '',   // Actual_Requirement
      department: '',           // Department
    });

const handleEditClick = (row) => {
  setForm({
    status: '', // or set from row if available
    designation: row.Designation || '',
    emp_name: row.Emp_Name || '',
    plant_code: row.Plant_code || '',
    total_requirement: row.Total_Requirement || '',
    availability: row.Availability || '',
    actual_requirement: row.Actual_Requirement || '',
    department: row.Department || '',
    mrf_id: row.mrf_id, // keep the id for update reference
  });
  setTransfer(true); // open modal
};


const loaderStyle = {
    border: '5px solid #f3f3f3',
    borderTop: '5px solid #3498db',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite',
    margin: '50px auto',
    };
  const [searchText, setSearchText] = useState('');
  const [data, setData] = useState([]);
  const [loading,setLoading] = useState(true);
  const [actualReq,setactualReq] = useState('');
   const location =useLocation();
   const navigate=useNavigate();
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 5,
    page: 0,
  });  
  const fetchData = async()=>
 {
    setLoading(true);
    try
    {
     const response = await axios.get('http://127.0.0.1:8000/api/manpower-upload-get'
      ,
      {
      headers:
      {
          "Content-Type":"application/json",
           Accept:'application/json',
          Authorization:`Bearer  ${userToken.token}`
        }
    }) 
     if(response.data && Array.isArray(response.data.data))
     {
        setData(response.data.data);
     }
    }
    catch(error)
    {
      console.error("Data is not in the Array Format here---");
    }finally
    {
     setLoading(false);
    }
  }
    useEffect(() => 
      { 
        setTimeout(()=>
        {
          fetchData(); // ✅ Force refresh if navigating from MyForm
          setLoading(false);
        },1000)    
        }, 
    []);
  
      useEffect(() => 
      {
          if (location.state?.refresh) 
         {
            fetchData(); // ✅ Force refresh if navigating from MyForm
          }
        }, [location]);
      useEffect(()=>
      {
       if(!userToken.token)
      {
        navigate('/')
       }
      },[navigate,userToken?.token])
  const handleSearch = (e) => 
  {
    setSearchText(e.target.value);
    setPaginationModel({...paginationModel,page:0}); // Reset page on search
  };
// Update the Actual Requirement
const handleModalSubmit = async () => {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/mrfUploadDataUpdate', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${userToken.token}`,
      },
      body: JSON.stringify({
        mrf_id: form.mrf_id,
        Total_Requirement: form.total_requirement,
        Designation: form.designation,
        Emp_Name: form.emp_name,
        Plant_code: form.plant_code,
        Availability: form.availability,
        Actual_Requirement: form.actual_requirement,
        Department: form.department,
        // add other fields if backend accepts
      }),
    });

    const result = await response.json();
    if (result.status === 200) {
      Swal.fire('Updated!', 'Manpower Upload details updated successfully.', 'success');
      fetchData();  // refresh list
      setTransfer(false); // close modal
    } else {
      Swal.fire('Error!', 'Failed to update data.', 'error');
    }
  } catch (error) {
    console.error('Error updating:', error);
    Swal.fire('Error!', 'Failed to update data.', 'error');
  }
};



  const columns = [
    { field: 'Plant_code', headerName: 'Plant Code',  flex: 0.8,
        minWidth: 100,
        sortable: false,
        filterable: false, 
    },
    { 
       field: 'Designation', headerName: 'Designation',
        flex: 0.8,
        minWidth: 100,
        sortable: false,
        filterable: false, 
      },
    {
      field: 'Total_Requirement',
      headerName: 'Total Requirement',
      flex: 0.8,
      minWidth: 100,
      sortable: false,
      filterable: false,
    },
    {
      field: 'Availability',
      headerName: 'Available',
      flex: 0.8,
      minWidth: 100,
      sortable: false,
      filterable: false,
    },
    {
      field: 'Actual_Requirement',
      headerName: 'Actual Requirement',
      flex: 0.8,
      minWidth: 100,
      sortable: false,
      filterable: false,
    },
    
    
    {
      field: 'created_at',
      headerName: 'Created At',
      flex: 0.8,
      minWidth: 100,
     sortable: false,
      filterable: false,
      valueFormatter: (params) => {
        if (!params) return '';
        const date = new Date(params);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
      },
    },
    {
    field: 'action',
    headerName: 'Action',
    flex: 0.6,
    minWidth: 100,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <button
        onClick={() => handleEditClick(params.row)}
       className="px-2 py-0 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
      >
        Edit
      </button>
    ),
  },
  ];
return (
<div className="p-2 shadow-md rounded-lg bg-white border">
{/***********************Transfer Modal here*********************/}
<Dialog open={transfer} handler={setTransfer} size="md" className="rounded-2xl shadow-xl">
  <DialogHeader className="p-0 rounded-t-2xl overflow-hidden">
    <div className="relative w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-4 py-2">
      <h2 className="text-center text-base font-semibold text-white font-inter">
        {form.mrf_id ? `MRF Upload Record - (${form.mrf_id})` : 'Loading...'}
      </h2>
      <button
        onClick={() => setTransfer(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-red-300 text-3xl font-bold leading-none focus:outline-none"
        aria-label="Close">
        &times;
      </button>
    </div>
  </DialogHeader>

  <DialogBody className="bg-slate-50 px-4 py-4">
    <div className="shadow-md border border-gray-200 rounded-lg p-4 bg-gradient-to-br from-blue-100 via-slate-50 to-indigo-100">
      <form className="space-y-4 text-sm text-gray-800">
        <div className="grid grid-cols-12 gap-3">
          {/* Employee Name - Read Only */}
          <div className="col-span-12 md:col-span-4">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Employee Name</label>
            <input
              type="text"
              value={form.emp_name || ''}
              readOnly
              className="w-full bg-gray-100 font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
          {/* Plant Code - Read Only */}
          <div className="col-span-12 md:col-span-4">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Plant Code</label>
            <input
              type="text"
              value={form.plant_code || ''}
              readOnly
              className="w-full bg-gray-100 font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
          {/* Designation - Read Only */}
          <div className="col-span-12 md:col-span-4">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Designation</label>
            <input
              type="text"
              value={form.designation || ''}
              readOnly
              className="w-full bg-gray-100 font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
          {/* Total Requirement - Editable */}
          <div className="col-span-12 md:col-span-4">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Total Requirement</label>
            <input
              type="text"
              value={form.total_requirement || ''}
              onChange={(e) => setForm({...form,total_requirement: e.target.value })}
              className="w-full bg-white font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
           {/* Actual Requirement - Read Only */}
          <div className="col-span-12 md:col-span-4">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Availability</label>
            <input
              type="text"
              value={form.availability || ''}
              readOnly
              className="w-full bg-gray-100 font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
          {/* Availability - Read Only */}
          <div className="col-span-12 md:col-span-4">
            <label className="block mb-1 font-bold text-blue-700 text-xs">Actual Requirement</label>
            <input
              type="text"
              value={form.actual_requirement|| ''}
              readOnly
              className="w-full bg-gray-100 font-medium border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
         
        </div>
      </form>
    </div>
  </DialogBody>

  <DialogFooter className="bg-gray-50 px-4 py-2 rounded-b-xl flex justify-end gap-3">
    <Button
      type="button"
      onClick={handleModalSubmit}
      className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1.5 rounded-md font-medium">
      Submit
    </Button>
    <Button
      onClick={() => setTransfer(false)}
      className="bg-gray-200 hover:bg-gray-300 text-sm text-gray-800 px-4 py-1.5 rounded-md font-medium">
      Close
    </Button>
  </DialogFooter>
</Dialog>
   {/* DataGrid section with improved styling */}
      <Paper sx={{
        width: '100%',
        padding: 2,
        border: '1px solid gray',
        borderRadius: '8px',
      }}>
        {/* Search bar */}
        <Box sx={{ mb: 2, width: '70%' }}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            value={searchText}
            onChange={handleSearch}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#8e7ad5' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>
        <Box sx={{
          width: '100%',
          height: '100%',
          borderRadius: '10px',
        }}>
          <DataGrid
           rows={data}
            columns={columns}
            getRowId={(row) => row.mrf_id}
            getRowClassName={(params) =>
              params.indexRelativeToCurrentPage % 2 === 0 ? 'even-row' : ''
            }
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[5, 10, 20]}
            autoHeight={false}
            rowHeight={30}
            columnHeaderHeight={30}
            processRowUpdate={handleEditClick} // ✅ Update handler
            onProcessRowUpdateError={(error) => console.error("Update error:", error)} // Optional error log
            experimentalFeatures={{ newEditingApi: true }}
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
    </div>
  );
};
export default MrfUploadList;
