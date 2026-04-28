package com.fitness.nutrihub.nutrifithub.DTO;

import lombok.Data;

@Data
public class WorkoutRequest {

    private String name;
    private Integer caloriesBurnPerMin;

}