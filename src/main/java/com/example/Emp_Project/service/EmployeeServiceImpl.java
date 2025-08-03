package com.example.Emp_Project.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Emp_Project.Repositories.EmployeeRepository;
import com.example.Emp_Project.entities.EmployeeEntity;
import com.example.Emp_Project.model.Employee;

@Service
public class EmployeeServiceImpl implements EmployeeService{

    @Autowired
    private EmployeeRepository employeeRepository;

    // List<Employee> employees = new ArrayList<>();  

    @Override
    public String creatEmployee(Employee employee) {
        EmployeeEntity employeeEntity = new EmployeeEntity();
        BeanUtils.copyProperties(employee, employeeEntity);

        employeeRepository.save(employeeEntity);
        // employees.add(employee);
        return "Saved Successfully";
    }


     @Override
    public Employee readEmployee(Long id) {
        EmployeeEntity employeeEntity = employeeRepository.findById(id).get();

        Employee employee = new Employee();
        BeanUtils.copyProperties(employeeEntity, employee);

        return employee;
    }



    @Override
    public List<Employee> readEmployees() {
        List<EmployeeEntity> employeesList = employeeRepository.findAll();
        List<Employee> employees = new ArrayList<>();

        for (EmployeeEntity employeeEntity : employeesList) {
            
            Employee emp = new Employee();
            emp.setId(employeeEntity.getId());
            emp.setName(employeeEntity.getName());
            emp.setPhoneno(employeeEntity.getPhoneno());
            emp.setEmail(employeeEntity.getEmail());

            employees.add(emp);
        }
       return employees;
    }

    

    @Override
    public boolean deleteEmployee(long id) {
        EmployeeEntity emp = employeeRepository.findById(id).get();
        employeeRepository.delete(emp);
        return true;
    }


    @Override
    public String updateEmployee(Long id, Employee employee) {
        EmployeeEntity exestingEmployee = employeeRepository.findById(id).get();

        exestingEmployee.setName(employee.getName());
        exestingEmployee.setEmail(employee.getEmail());
        exestingEmployee.setPhoneno(employee.getPhoneno());

        employeeRepository.save(exestingEmployee);

        return "Update Successfully";
    }

   

    //  @Override
    // public boolean deleteEmployee(long id) {
    //     // Correct way: remove the employee whose id matches
    //     return employees.removeIf(emp -> emp.getId() == id);
    // }

}
