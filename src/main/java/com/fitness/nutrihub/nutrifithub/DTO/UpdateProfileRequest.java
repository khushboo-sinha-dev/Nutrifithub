package com.fitness.nutrihub.nutrifithub.DTO;

import lombok.Data;

@Data
public class UpdateProfileRequest {
    private Integer age;

    private Double height;

    private Double weight;

    private String gender;

    private String fitnessGoal;

    private Integer dailyCalorieGoal;
    
    private Integer dailyWaterGoal;
}
