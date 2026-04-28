package com.fitness.nutrihub.nutrifithub.DTO;


import java.time.LocalDate;

import lombok.Data;

@Data
public class WaterLogResponse {
     private Long id;
    private Integer glasses;
    private LocalDate logDate;

}
