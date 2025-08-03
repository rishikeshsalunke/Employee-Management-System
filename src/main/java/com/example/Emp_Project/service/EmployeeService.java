package com.example.Emp_Project.service;

import java.util.List;

import com.example.Emp_Project.model.Employee;

public interface EmployeeService {
    
    // Create
    String creatEmployee(Employee employee);

    // Read
    List<Employee> readEmployees();

    // Delete by Id
    boolean deleteEmployee(long id);
    
    
    String updateEmployee(Long id, Employee employee);

    
    Employee readEmployee(Long id);

}
