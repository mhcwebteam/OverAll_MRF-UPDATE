import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { HiTrash } from 'react-icons/hi';


const StatUploadForm = () => {
  const [userToken, setToken] = useState(() => {
    return JSON.parse(localStorage.getItem('userInfo')) || {};
  });

  const [backendStationeryItems, setBackendStationeryItems] = useState([]);
  // console.log(backendStationeryItems);
  const SearchableSelect = ({
    options = [],
    value = '',
    onChange,
    placeholder = "Search items...",
    className = "",
    error = false
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

    const inputRef = useRef(null);
    const dropdownRef = useRef(null);

    const getStatStoreDropdown = async () => {
      try {
        const getStatStore = await fetch("http://127.0.0.1:8000/api/statstock", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            Authorization: `Bearer ${userToken.token}`
          }
        })
        const getData = await getStatStore.json();
        setBackendStationeryItems(getData.data?getData.data:[])
      }
      catch (error) {
        console.error("Error In Fetching Data");
      }
    }

    useEffect(() => {
      getStatStoreDropdown();
    }, [])

    // Filter options based on search term
    useEffect(() => {
      const filtered = options.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredOptions(filtered);
      setHighlightedIndex(-1);
    }, [searchTerm, options]);

    // Set search term when value changes from outside
    useEffect(() => {
      setSearchTerm(value);
    }, [value]);

    // Handle click outside to close dropdown
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (
          inputRef.current &&
          !inputRef.current.contains(event.target) &&
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target)
        ) {
          setIsOpen(false);
        }
      };

      const handleScroll = () => {
        if (isOpen) {
          calculateDropdownPosition();
        }
      };

      const handleResize = () => {
        if (isOpen) {
          calculateDropdownPosition();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('scroll', handleScroll, true);
      window.addEventListener('resize', handleResize);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        window.removeEventListener('scroll', handleScroll, true);
        window.removeEventListener('resize', handleResize);
      };
    }, [isOpen]);

    const handleInputChange = (e) => {
      const newValue = e.target.value;
      setSearchTerm(newValue);
      if (!isOpen) {
        calculateDropdownPosition();
      }
      setIsOpen(true);
      onChange(newValue);
    };

    const calculateDropdownPosition = () => {
      if (inputRef.current) {
        const rect = inputRef.current.getBoundingClientRect();
        const dropdownHeight = 240; // max-h-60 = 240px
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;

        // Show above if there's more space above or not enough space below
        const showAbove = spaceAbove > spaceBelow && spaceBelow < dropdownHeight;

        setDropdownPosition({
          top: showAbove ? rect.top + window.scrollY - dropdownHeight : rect.bottom + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width
        });
      }
    };

    const handleInputFocus = () => {
      calculateDropdownPosition();
      setIsOpen(true);
    };

    const handleOptionSelect = (option) => {
      setSearchTerm(option);
      onChange(option);
      setIsOpen(false);
      inputRef.current?.blur();
    };

    const handleKeyDown = (e) => {
      if (!isOpen) {
        if (e.key === 'ArrowDown' || e.key === 'Enter') {
          calculateDropdownPosition();
          setIsOpen(true);
          return;
        }
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHighlightedIndex(prev =>
            prev < filteredOptions.length - 1 ? prev + 1 : prev
          );
          break;

        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
          break;

        case 'Enter':
          e.preventDefault();
          if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
            handleOptionSelect(filteredOptions[highlightedIndex]);
          }
          break;

        case 'Escape':
          setIsOpen(false);
          inputRef.current?.blur();
          break;

        default:
          break;
      }
    };

    const inputStyle = error
      ? "w-full border border-red-500 rounded-full h-7 px-2 text-xs focus:outline-none focus:ring-1 focus:ring-red-400 bg-red-50"
      : "w-full border border-blue-500 rounded-full h-7 px-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400";

    return (
      <div className="relative w-full">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={`${inputStyle} ${className} pr-6`}
            autoComplete="off"
          />

          {/* Search Icon */}
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Dropdown - FIXED POSITION TO APPEAR ABOVE TABLE */}
        {isOpen && (
          <div
            ref={dropdownRef}
            className="fixed bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto"
            style={{
              zIndex: 9999,
              top: `${dropdownPosition.top}px`,
              left: `${dropdownPosition.left}px`,
              width: `${dropdownPosition.width}px`
            }}
            onMouseDown={(e) => e.preventDefault()} // Prevent blur on dropdown click
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <div
                  key={index}
                  onClick={() => handleOptionSelect(option)}
                  className={`px-3 py-2 cursor-pointer text-sm hover:bg-blue-100 ${index === highlightedIndex ? 'bg-blue-100' : ''
                    } ${searchTerm === option ? 'bg-blue-50 font-medium' : ''}`}
                >
                  {option}
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-500">
                No items found
              </div>
            )}
          </div>
        )}
      </div>
    );
  };
  // Initialize form data with user information from token
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    request_for: "",
    name: userToken.employee || "",
    email: userToken.Email || "",
    emp_id: userToken.Emp_Id || "",
    department: "",
    hod_name: "",
    items: [{ stationary: "", quantity: "", remarks: "" }],
    invoice: "",
    invoicedate: "",
  });

  // Add a state for the form mode (update or upload)
  const [formMode, setFormMode] = useState('update'); // 'update' or 'upload'
  const [file, setFile] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(""); // "submit", "draft", or "error"
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const navigate = useNavigate();

  // Set only today's date when form loads, clear localStorage on refresh
  useEffect(() => {
    // Check if this is a page refresh
    const isPageRefresh = performance.navigation &&
      performance.navigation.type === 1;

    // Alternative check for browsers that don't support performance.navigation
    if (isPageRefresh || document.referrer === document.location.href) {
      // Clear localStorage on page refresh
      localStorage.removeItem('stationeryFormDraft');
    }

    // Always set today's date
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, date: formattedDate }));
  }, []);

  const handleBack = () => {
    navigate('/dashboard');
  };

  const validateForm = () => {
    const newErrors = {};

    if (formMode === 'update') {
      // Validation for update mode
      const requiredFields = ['invoice', 'invoicedate'];

      const fieldTypes = {
        invoice: 'input',       // text input
        invoicedate: 'select'   // dropdown/select field
      };

      requiredFields.forEach(field => {
        if (!formData[field]) {
          const action = fieldTypes[field] === 'select' ? 'select' : 'enter';
          const fieldName = field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          newErrors[field] = `Please ${action} ${fieldName}`;
        }
      });

      // Validate each item in the items array
      let hasItemError = false;
      formData.items.forEach((item) => {
        if (!item.stationary || !item.quantity) {
          hasItemError = true;
        }
      });

      if (hasItemError) {
        newErrors.items = 'Please Select Stationery items and Quantity';
      }
    } else {
      // Validation for upload mode
      if (!file) {
        newErrors.file = 'File is required';
      }

      // Added invoice date validation for upload mode as well
      if (!formData.invoicedate) {
        newErrors.invoicedate = 'Please Select Invoice date';
      }
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear the error for this field if it exists
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleRadioChange = (value) => {
    setFormData(prev => ({ ...prev, request_for: value }));

    // Clear the error for this field if it exists
    if (errors.request_for) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.request_for;
        return newErrors;
      });
    }
  };

  const handleItemChange = (e, index) => {
    const { name, value } = e.target;
    const updatedItems = [...formData.items];
    updatedItems[index] = { ...updatedItems[index], [name]: value };
    setFormData(prev => ({ ...prev, items: updatedItems }));

    // Clear the items error if all items now have values
    if (errors.items) {
      const allItemsValid = updatedItems.every(item => item.stationary && item.quantity);
      if (allItemsValid) {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.items;
          return newErrors;
        });
      }
    }
  };

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { stationary: "", quantity: "", remarks: "" }],
    }));
  };

  const handleRemoveItem = (index) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index),
      }));
    }
  };

  const handleReset = () => {
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];

    setFormData({
      date: formattedDate,
      request_for: "",
      name: userToken.employee || "",
      email: userToken.Email || "",
      emp_id: userToken.Emp_Id || "",
      department: "",
      hod_name: "",
      items: [{ stationary: "", quantity: "", remarks: "" }],
      invoice: "",
      invoicedate: "",
    });
    setErrors({});
    setAttempted(false);
    setFile(null);

    // Clear the saved draft from localStorage
    localStorage.removeItem('stationeryFormDraft');
  };

  const handleSaveAsDraft = () => {
    // Save form data to localStorage with the current mode
    const dataToSave = formMode === 'upload'
      ? { ...formData, formMode, hasFile: !!file } // We can't store the actual file in localStorage
      : { ...formData, formMode };

    localStorage.setItem('stationeryFormDraft', JSON.stringify(dataToSave));

    // Show the draft modal
    setModalType("draft");
    setShowModal(true);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    // Clear file error if it exists
    if (errors.file) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.file;
        return newErrors;
      });
    }
  };

  // Updated to use single API endpoint
  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttempted(true); // Mark that submission was attempted

    // Run validation
    const isValid = validateForm();
     
    if (!isValid) {
      // Show error modal
      setModalType("error");
      setShowModal(true);
      return;
    }

    try {
      // Single API endpoint for both modes
      const endpoint = 'http://127.0.0.1:8000/api/stationary-upload';

      let requestData;

      if (formMode === 'update') {
        // Format data for manual entry (UPDATE mode)
        const stationary_items = formData.items.map(item => ({
          name: item.stationary,
          quantity: parseInt(item.quantity, 10),
         // remarks: item.remarks || ""
        }));
console.log(stationary_items);
        // Send JSON data for update mode
        requestData = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            Authorization: `Bearer ${userToken.token}`
          },
          body: JSON.stringify({
            invoice_number: formData.invoice,
            invoicedate: formData.invoicedate,
            stationary_items: stationary_items
          })
        };
      } else {
        // Send FormData for upload mode
        const formDataObj = new FormData();
        formDataObj.append('file', file);
        formDataObj.append('invoicedate', formData.invoicedate);

        requestData = {
          method: "POST",
          headers: {
            "Accept": "application/json",
            Authorization: `Bearer ${userToken.token}`
          },
          body: formDataObj
        };
      }

      const response = await fetch(endpoint, requestData);
      const responseData = await response.json();

      if (response.ok && responseData.success) {
        setModalType("submit");
        setShowModal(true);
        // Reset form after successful submission
        handleReset();
      } else {
        console.error("API Error:", responseData.message || responseData.errors);
        setModalType("error");
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error in Storing Data", error);
      setModalType("error");
      setShowModal(true);
    }
  };

  const inputStyle = "w-80 border border-blue-500 rounded-full p-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400";
  const highlightedInputStyle = "w-80 border border-blue-500 rounded-full p-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 bg-blue-50";
  const errorInputStyle = "w-80 border border-red-500 rounded-full p-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-red-400 bg-red-50";
  const buttonStyle = "px-6 py-2 text-sm font-medium rounded-md transition-colors duration-300";
  const activeButtonStyle = `${buttonStyle} bg-blue-600 text-white`;
  const inactiveButtonStyle = `${buttonStyle} bg-gray-300 text-gray-700`;

  // Function to determine the correct style for input fields
  const getInputStyle = (fieldName) => {
    if (errors[fieldName] && attempted) {
      return errorInputStyle;
    }

    // Highlighted fields are date, name, email, emp_id
    if (['date', 'name', 'email', 'emp_id'].includes(fieldName)) {
      return highlightedInputStyle;
    }

    return inputStyle;
  };

  const Modal = ({ onClose }) => {
    const hasErrors = modalType === "error";
    const isDraft = modalType === "draft";

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-4 rounded-md max-w-md w-full text-center">
          <div className="flex justify-center mb-2">
            {hasErrors ? (
              <div className="rounded-full border-2 border-red-400 p-2 inline-flex">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </div>
            ) : isDraft ? (
              <div className="rounded-full border-2 border-blue-500 p-2 inline-flex">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path>
                </svg>
              </div>
            ) : (
              <div className="rounded-full border-2 border-green-500 p-2 inline-flex">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            )}
          </div>
          <h2 className="text-xl font-bold mb-1">
            {hasErrors ? "Error" : isDraft ? "Draft Saved" : "Success"}
          </h2>
          <p className="mb-4 text-sm">
            {hasErrors ? "Please fill all required fields." : isDraft ? "Form saved as draft!" : "Form submitted successfully!"}
          </p>
          <button
            onClick={onClose}
            className="bg-indigo-600 text-white px-4 py-1 rounded-md font-medium text-sm"
          >
            OK
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="py-3 px-3">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow border-2 border-blue-500 overflow-hidden">
          <div className="p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <img src="./quote6.png" alt="Logo" className="mr-4 w-60 h-12 rounded-lg" />
              </div>
              <div className="flex-grow flex justify-center">
                {/* Heading inside a blue box */}
                <div className="bg-[#83bcc9] px-5 py-1.5 rounded-lg inline-block -ml-20">
                  <h1 className="text-xl font-bold text-white">Stationery Upload Form</h1>
                </div>
              </div>
              <div>
                <button
                  onClick={handleBack}
                  className="text-white bg-gradient-to-br from-[#4183a5] via-[#56b2c4] to-[#139aed] hover:bg-gradient-to-r hover:from-[#c71d6f] hover:to-[#d09693] rounded-full p-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="h-0.5 bg-blue-600 w-[95%] mx-auto"></div>

          {/* Mode Selection Buttons */}
          <div className="flex justify-center gap-6 mt-4">
            <button
              type="button"
              onClick={() => setFormMode('update')}
              className={formMode === 'update' ? activeButtonStyle : inactiveButtonStyle}
              disabled={formMode === 'update'}
            >
              UPDATE
            </button>
            <button
              type="button"
              onClick={() => setFormMode('upload')}
              className={formMode === 'upload' ? activeButtonStyle : inactiveButtonStyle}
              disabled={formMode === 'upload'}
            >
              UPLOAD
            </button>
          </div>

          <div className="p-3">
            <form onSubmit={handleSubmit} noValidate>
              {/* Updated Layout - 40% image, 60% fields */}
              <div className="grid grid-cols-10 gap-4">
                {/* Image Section - 40% (4 columns out of 10) */}
                <div className="col-span-4 flex justify-center items-start">
                  <img
                    src="./stationeryimg.jpg"
                    alt="Form process illustration"
                    className="max-w-full max-h-48 mb-3 mt-4"
                  />
                </div>

                {/* Fields Section - 60% (6 columns out of 10) */}
                <div className="col-span-6 space-y-1">
                  {formMode === 'update' ? (
                    // UPDATE MODE FORM FIELDS - Reordered: Invoice Number, Invoice Date, Date
                    <>
                      {/* Invoice number - First */}
                      <div className="mb-2">
                        <div className="flex items-center gap-3">
                          <label className="w-32 text-indigo-800 font-bold text-xs flex-shrink-0">
                            Invoice Number<span className="text-red-500 ml-1">*</span>
                          </label>
                          <input
                            type="text"
                            name="invoice"
                            value={formData.invoice || ""}
                            onChange={handleChange}
                            className={`${getInputStyle('invoice')} h-7 text-xs px-2`}
                          />
                        </div>
                        {errors.invoice && attempted && (
                          <div className="pl-36 text-red-500 text-xs mt-0.5">{errors.invoice}</div>
                        )}
                      </div>

                      {/* Invoice Date field - Second */}
                      <div className="mb-2">
                        <div className="flex items-center gap-3">
                          <label className="w-32 text-indigo-800 font-bold text-xs flex-shrink-0">
                            Invoice Date<span className="text-red-500 ml-1">*</span>
                          </label>
                          <input
                            type="date"
                            name="invoicedate"
                            value={formData.invoicedate}
                            onChange={handleChange}
                            className={`${getInputStyle('invoicedate')} py-1 text-xs bg-transparent`}
                          />
                        </div>
                        {errors.invoicedate && attempted && (
                          <div className="pl-36 text-red-500 text-xs mt-0.5">{errors.invoicedate}</div>
                        )}
                      </div>

                      {/* System Date field - Third */}
                      <div className="mb-2">
                        <div className="flex items-center gap-3">
                          <label className="w-32 text-indigo-800 font-bold text-xs flex-shrink-0">
                            Date<span className="text-red-500 ml-1">*</span>
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            readOnly
                            className={`${getInputStyle('date')} py-1 text-xs`}
                          />
                        </div>
                      </div>

                      {/* Table section */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-2 max-w-[500px]">
                          <label className="text-indigo-800 font-bold text-xs">Stationery Items</label>
                          <button
                            type="button"
                            onClick={handleAddItem}
                            className="bg-blue-600 hover:bg-gradient-to-r hover:from-[#c71d6f] hover:to-[#d09693] text-white w-7 h-7 rounded-lg flex items-center justify-center text-base"
                          >
                            +
                          </button>
                        </div>

                        {/* Header with four columns including S.No and Action - Reduced width */}
                        <div className="bg-blue-600 text-white grid grid-cols-12 p-1.5 rounded-t-lg text-xs font-semibold max-w-[500px]">
                          <div className="col-span-1 text-center border-r border-white">S.No</div>
                          <div className="col-span-5 px-2 border-r border-white">Stationery Item</div>
                          <div className="col-span-4 px-2 border-r border-white">Quantity</div>
                          <div className="col-span-2 text-center">Action</div>
                        </div>

                        {/* Items with four columns - Reduced width */}
                        <div className="max-h-36 overflow-y-auto border border-t-0 border-gray-300 rounded-b-lg max-w-[500px]">
                          {formData.items.map((item, index) => (
                            <div key={index} className="grid grid-cols-12 p-1 border-b border-gray-200 text-xs items-center">
                              {/* S.No column */}
                              <div className="col-span-1 text-center border-r border-gray-300 py-1">
                                {index + 1}
                              </div>

                              {/* Stationery Item SearchableSelect - Properly aligned */}
                              <div className="col-span-5 px-1 border-r border-gray-300">
                                <SearchableSelect
                                  options={backendStationeryItems.map(item => item.MAT)}
                                  value={item.stationary}
                                  onChange={(value) => {
                                    const event = { target: { name: 'stationary', value: value } };
                                    handleItemChange(event, index);
                                  }}
                                  placeholder="Search items..."
                                  error={errors.items && attempted}
                                  className="text-xs"
                                />
                              </div>

                              {/* Quantity input - Properly aligned */}
                              <div className="col-span-4 px-1 border-r border-gray-300">
                                <input
                                  type="number"
                                  name="quantity"
                                  placeholder="Qty"
                                  min="1"
                                  value={item.quantity}
                                  onChange={(e) => handleItemChange(e, index)}
                                  className={`${errors.items && attempted ? 'border-red-500 bg-red-50' : 'border-blue-500'} w-full border rounded-full h-7 px-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400`}
                                />
                              </div>

                              {/* Action column with delete button - Properly aligned */}
                              <div className="col-span-2 flex justify-center py-1">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveItem(index)}
                                  disabled={formData.items.length === 1}
                                  className={`${formData.items.length === 1
                                    ? 'text-gray-400 cursor-not-allowed'
                                    : 'text-red-600 hover:text-red-800'
                                    }`}
                                >
                                  <HiTrash className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Error Message for Items */}
                        {errors.items && attempted && (
                          <div className="text-red-500 text-xs mt-1 max-w-[500px]">{errors.items}</div>
                        )}
                      </div>
                    </>
                  ) : (
                    // UPLOAD MODE FORM FIELDS
                    <>
                      {/* Invoice Date field */}
                      <div className="mb-2">
                        <div className="flex items-center gap-3">
                          <label className="w-32 text-indigo-800 font-bold text-xs flex-shrink-0">
                            Invoice Date<span className="text-red-500 ml-1">*</span>
                          </label>
                          <input
                            type="date"
                            name="invoicedate"
                            value={formData.invoicedate}
                            onChange={handleChange}
                            className={`${getInputStyle('invoicedate')} py-1 text-xs bg-transparent`}
                          />
                        </div>
                        {errors.invoicedate && attempted && (
                          <div className="pl-36 text-red-500 text-xs mt-0.5">{errors.invoicedate}</div>
                        )}
                      </div>

                      {/* File Upload field */}
                      <div className="mb-4">
                        <div className="flex items-center gap-3">
                          <label className="w-32 text-indigo-800 font-bold text-xs flex-shrink-0">
                            Upload File<span className="text-red-500 ml-1">*</span>
                          </label>
                          <input
                            type="file"
                            name="file"
                            onChange={handleFileChange}
                            className={`${errors.file && attempted ? errorInputStyle : inputStyle} py-1 text-xs`}
                            accept=".xlsx,.xls,.csv,.pdf"
                          />
                        </div>
                        {errors.file && attempted && (
                          <div className="pl-36 text-red-500 text-xs mt-0.5">{errors.file}</div>
                        )}
                      </div>

                      {/* File information */}
                      {file && (
                        <div className="bg-blue-50 p-3 rounded-lg mt-2 mb-2 max-w-[500px]">
                          <h3 className="text-sm font-semibold text-blue-800">File Information:</h3>
                          <p className="text-xs text-gray-700 mt-1">Name: {file.name}</p>
                          {/* <p className="text-xs text-gray-700">Size: {(file.size / 1024).toFixed(2)} KB</p>
                          <p className="text-xs text-gray-700">Type: {file.type || "Unknown"}</p> */}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Centered Buttons */}
              <div className="flex justify-center gap-5 mt-5">
                <button
                  type="button"
                  onClick={handleSaveAsDraft}
                  className="bg-blue-600 hover:bg-gradient-to-r hover:from-[#c71d6f] hover:to-[#d09693] text-white px-5 py-1.5 rounded-md flex items-center gap-1.5 text-sm"
                >
                  Save as Draft
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-gradient-to-r hover:from-[#c71d6f] hover:to-[#d09693] flex items-center gap-1.5 text-white px-5 py-1.5 rounded-md text-sm"
                >
                  Submit
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default StatUploadForm;