import axios from 'axios';

const EMPLOYEE_SB_API_BASE_URL = "http://localhost:8080/employees"

class EmployeeService{
    saveEmployee(employee){
        return axios.post(EMPLOYEE_SB_API_BASE_URL, employee)
    }

    getEmployees(employee){
        return axios.get(EMPLOYEE_SB_API_BASE_URL, employee)
    }

    getEmployeeById(id){
        return axios.get(EMPLOYEE_SB_API_BASE_URL + "/" + id)
    }

    deleteEmployeeById(id){
        return axios.delete(EMPLOYEE_SB_API_BASE_URL + "/" + id)
    }

    updateEmployee(employee, id){
        return axios.put(EMPLOYEE_SB_API_BASE_URL + "/" + id, employee)
    }
}

export default new EmployeeService();