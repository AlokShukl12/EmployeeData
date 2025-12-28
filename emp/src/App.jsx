import { useState } from 'react'
import { useTable, useGlobalFilter, useSortBy } from 'react-table';
import React from 'react';
import axios from 'axios';


import './App.css'

function App() {
  const [employees, setEmployees] = useState([]);
  const [showCancel, setShowCancel] = useState(false);
  const [errorShow , setErrorShow] = useState("");
  const columns = React.useMemo(() =>[
     {Header: 'EmployeeId', accessor: 'employeeId' },
    {Header: 'Name', accessor: 'name' },
    { Header: 'Manager', accessor: 'manager' },
    { Header: 'Salary', accessor: 'salary' },

    {Header: "Edit", id: "Edit", accessor:"edit", 
      Cell: props =>(<button className='editBtn' onClick={()=>handleUpdate(props.row.original)}>Edit</button>)},
    {Header: "Delete", id: "Delete", accessor:"delete",
       Cell: props =>(<button className='deleteBtn' onClick={handleDelete}>Delete</button>)}
  ], []);



  const data = React.useMemo(() => employees,[]);
  const [employeeData, setEmployeeData] = useState({name:"",manager:'',salary:""});
  const {getTableProps, getTableBodyProps, headerGroups,rows,prepareRow,state,setGlobalFilter} = useTable({columns,data:employees},useGlobalFilter,useSortBy);
  const {globalFilter} = state;
  const getAllEmployees = ()=>{
    axios.get("http://localhost:8086/employees").then((res)=>{
      setEmployees(res.data);
    });
  }

  const handleUpdate = (emp)=>{
    setEmployeeData(emp);
    setShowCancel(true);
  }

  const clearAll = () =>{
    setEmployeeData({name:"",manager:'',salary:""});
    getAllEmployees();
  }
  const handleDelete = async(e) =>{
    const empId = e.target.closest("tr").firstChild.innerText;
    await axios.delete(`http://localhost:8086/employees/${empId}`).then((res)=>{
      console.log(res.data);
    });
    clearAll();
  }
  const handleSubmit = async(e) =>{
    e.preventDefault();
    if(!employeeData.name || !employeeData.manager || !employeeData.salary){
      setErrorShow("All fields are required");
      return;
    }
    if(errorShow.length > 0 && employeeData.employeeId){
       await axios.post("http://localhost:8086/employees",employeeData).then((res)=>{
      console.log(res.data);
       });
    }else {
       await axios.post("http://localhost:8086/employees",employeeData).then((res)=>{
      console.log(res.data);
    });
    }
    clearAll();
  }
  const handleCancel = () =>{
    setEmployeeData({name:"",manager:'',salary:""});
    setShowCancel(false);
  }

  const handleChange = (e) =>{
    setEmployeeData({...employeeData,[e.target.name]:e.target.value});
  }
  

  React.useEffect(()=>{
    getAllEmployees();
  },[]);

  return (
    <>
      <div className='mainContainer'>
        <h1>Employee</h1>
        <div className='addpanel'>
          <div className='addpaneldiv'>
            <label htmlFor="name">Name</label> <br />
            <input className='addpanelInput' type="text" name="name" id="name" value={employeeData.name} onChange={handleChange} />
          </div>
          <div className='addpaneldiv'>
            <label htmlFor="manager">Manager</label> <br />
            <input className='addpanelInput' type="text" name="manager" id="manager" value={employeeData.manager} onChange={handleChange} />
          </div>
          <div className='addpaneldiv'>
            <label htmlFor="salary">Salary</label> <br />
            <input className='addpanelInput' type="text" name="salary" id="salary" value={employeeData.salary} onChange={handleChange} />
          </div>
          <button className='addbtn'onClick={handleSubmit}> {employeeData.employeeId?"Update":"Add"}</button>
          <button className='cancelbtn' disabled={!showCancel} onClick={handleCancel}>Cancel</button>
        </div>
        <input className='searchinput' value={globalFilter || ""} onChange={(e)=>setGlobalFilter(e.target.value)} type="search" name="searchinput" id="searchinput" placeholder='searchEmp' />
      </div>
      <table className='table' {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps(column.getSortByToggleProps())} key={column.id}>{column.render('Header')}
                {column.isSorted && <span>{column.isSortedDesc ? " 👍" : "😒"}</span>}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.map((row) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} key={row.id}>
                {row.cells.map((cell) => (
                  <td {...cell.getCellProps()} key={cell.id}>{cell.render('Cell')}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  )
}

export default App
