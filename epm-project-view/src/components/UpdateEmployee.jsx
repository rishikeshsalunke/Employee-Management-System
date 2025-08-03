import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import EmployeeService from '../service/EmployeeService'


function UpdateEmployee() {
    
    const {id} = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    id: id,
    name:'',
    phoneno:'',
    email:'',
  });

  
  const handleChange = (e) =>{
    const value = e.target.value;
    setEmployee({...employee, [e.target.name]: value})
  }

     useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await EmployeeService.getEmployeeById(employee.id);
            setEmployee(response.data);
          } catch (error) {
            console.log(error);
          }
        };
        fetchData();
      }, [])

  // For save
  const updateEmployee = (e) =>{
    e.preventDefault();
    EmployeeService.updateEmployee(employee, id)
    .then((response) => {
      console.log("saved",response);
      navigate("/")
    })
    .catch((error) => {
      console.log(error);
    })
  }


  return (
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-[8px] border border-white/50 mt-20 mb-20 rounded-2xl shadow-2xl py-16 px-16">
      <h2 className="text-center text-4xl md:text-5xl font-bold text-emerald-400 mb-10">
        Update Employee Details
      </h2>
      <div className="space-y-6">
        <input
          name="name"
          value={employee.name}
          onChange={handleChange}
          type="text"
          placeholder="Name"
          className="w-full py-3 px-4 rounded-xl bg-white text-black text-2xl font-semibold focus:ring-2 focus:ring-emerald-500"
        />
        <input
          name="phoneno"
          value={employee.phoneno}
          onChange={handleChange}
          type="number"
          placeholder="Phone Number"
          className="w-full py-3 px-4 rounded-xl bg-white text-black text-2xl font-semibold focus:ring-2 focus:ring-emerald-500"
        />
        <input
          name="email"
          value={employee.email}
          onChange={handleChange}
          type="email"
          placeholder="Email"
          className="w-full py-4 px-5 rounded-xl bg-white text-black text-2xl font-semibold focus:ring-2 focus:ring-emerald-500"
        />
      </div>
      <div className="flex justify-center space-x-5 mt-10">
        <button
          onClick={updateEmployee}
          className="bg-emerald-500 hover:bg-emerald-600 px-7 py-4 rounded-2xl text-2xl font-semibold shadow-md"
        >
          Update
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-red-500 hover:bg-red-600 px-7 py-4 rounded-2xl text-2xl font-semibold shadow-md"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export default UpdateEmployee