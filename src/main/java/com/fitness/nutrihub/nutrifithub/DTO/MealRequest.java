package com.fitness.nutrihub.nutrifithub.DTO;

import lombok.Data;
import java.time.LocalDate;

@Data
public class MealRequest {

    private Long foodId;
    private Integer quantity;
    private String mealType;
    private LocalDate logDate;

}