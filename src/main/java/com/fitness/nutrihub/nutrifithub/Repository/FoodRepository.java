package com.fitness.nutrihub.nutrifithub.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fitness.nutrihub.nutrifithub.Entity.Food;

public interface FoodRepository  extends JpaRepository<Food, Long> {
    
}
