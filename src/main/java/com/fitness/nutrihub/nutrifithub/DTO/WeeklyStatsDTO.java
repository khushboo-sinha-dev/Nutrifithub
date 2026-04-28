package com.fitness.nutrihub.nutrifithub.DTO;

import java.time.LocalDate;

public class WeeklyStatsDTO {

    private LocalDate date;
    private Double total;

    public WeeklyStatsDTO(LocalDate date, Double total) {
        this.date = date;
        this.total = total;
    }

    public WeeklyStatsDTO(LocalDate date, Number total) {
        this.date = date;
        this.total = total == null ? null : total.doubleValue();
    }

    public LocalDate getDate() {
        return date;
    }

    public Double getTotal() {
        return total;
    }
}