package com.Employee.Employee.service;

import com.Employee.Employee.entity.Employee;
import com.Employee.Employee.repository.EmployeeRepo;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService{

    @Autowired
    private EmployeeRepo employeeRepo;
    @Override
    public List<Employee> getAllEmployees() {
        return (List<Employee>) employeeRepo.findAll();
    }

    @Override
    public Employee getEmployeeById(Long EmployeeId) {
        return employeeRepo.findById(EmployeeId).get();
    }

    @Override
    public Employee addEmployee(Employee employee) {
        return employeeRepo.save(employee);
    }

    @Override
    public Employee updateEmployee(Employee employee) {
        return employeeRepo.save(employee);
    }

    @Override
    public String deleteEmployee(Employee employee) {
        employeeRepo.delete(employee);
        return "Employee has been deleted";
    }
}
