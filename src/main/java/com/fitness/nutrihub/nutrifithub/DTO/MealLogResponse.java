package com.fitness.nutrihub.nutrifithub.DTO;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class MealLogResponse {

    private Long id;

    private String foodName;
    private Integer calories;

    private Integer quantity;
    private String mealType;

    private LocalDate logDate;
}
