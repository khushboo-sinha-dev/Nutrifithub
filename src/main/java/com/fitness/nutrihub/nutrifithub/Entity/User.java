package com.fitness.nutrihub.nutrifithub.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    private Integer age;

    private String gender;

    private Double height;

    private Double weight;

    private String goal;

    private String fitnessGoal;
    
    private Integer dailyCalorieGoal;

    private Integer dailyWaterGoal;
}
