import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import EmployeeService from '../service/EmployeeService';

const EmployeeList = () => {

  //delete
  const deleteEmployee = (e, id) => {
    e.preventDefault();
        EmployeeService.deleteEmployeeById(id)
        .then(() => {
          if(employees){
            setEmployees((prevElement) => {
            return prevElement.filter((employee) => employee.id !==id);
          })
          }
        })  
  }

  //edit
  const editEmployee = (e, id) => {
    e.preventDefault();
    navigate(`/editEmployee/${id}`);
  };

  const [loading, setLoading] = useState(true); 

  const [employees, setEmployees] = useState([]);

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const response = await EmployeeService.getEmployees();
          setEmployees(response.data);
        } catch (error) {
          console.log(error);
        }
        setLoading(false);
      };
      fetchData();
    }, [])
  
    const navigate = useNavigate();
  return (
    <div className="container mx-auto my-10 px-4">
      <div className="flex justify-end mb-6">
        <button
          onClick={() => navigate("/addEmployee")}
          className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-4 rounded-2xl font-semibold text-2xl shadow-lg transition duration-200">
          <span className="text-3xl">➕</span>
          <span>Add Employee</span>
        </button>
      </div>

      <div className="overflow-x-auto bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-2xl">
        <table className="min-w-full">
          <thead className="bg-slate-700">
            <tr>
              <th className="px-6 py-3 text-left text-3xl">Name</th>
              <th className="px-6 py-3 text-left text-3xl">Phone No</th>
              <th className="px-6 py-3 text-left text-3xl">Email</th>
              <th className="px-6 py-3 text-left text-3xl">Action</th>
            </tr>
          </thead>
          {!loading && (
            <tbody>
              {employees.map(employee => (
                <tr key={employee.id} className="hover:bg-slate-700 border-b border-slate-600">
                  <td className="px-6 py-4 text-xl">{employee.name}</td>
                  <td className="px-6 py-4 text-xl">{employee.phoneno}</td>
                  <td className="px-6 py-4 text-xl">{employee.email}</td>
                  <td className="px-6 py-4 space-x-2">
                    <button onClick={e => editEmployee(e, employee.id)} className="hover:text-emerald-400 text-xl">Edit 📝</button>
                    <button onClick={e => deleteEmployee(e, employee.id)} className="hover:text-red-400 text-xl">Delete 🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>
    </div>
    
  )
}

export default EmployeeList