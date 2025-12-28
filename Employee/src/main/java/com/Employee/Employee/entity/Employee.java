package com.Employee.Employee.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
@Table(name = "Employee")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "employeeid")
    private Long employeeId;
    @Column(name = "name")
    private String name;
    @Column(name = "manager")
    private  String manager;
    @Column(name = "salary")
    private  Integer salary;
}
