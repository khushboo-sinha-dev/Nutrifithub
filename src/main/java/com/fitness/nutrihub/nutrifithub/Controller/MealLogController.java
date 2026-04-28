package com.fitness.nutrihub.nutrifithub.Controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fitness.nutrihub.nutrifithub.DTO.MealLogResponse;
import com.fitness.nutrihub.nutrifithub.DTO.MealRequest;
import com.fitness.nutrihub.nutrifithub.Service.MealLogService;

@RestController
@RequestMapping("/meallog")
@CrossOrigin("*")
public class MealLogController {

    @Autowired
    private MealLogService mealLogService;

    @PostMapping
    public MealLogResponse logMeal(@RequestBody MealRequest request) {
        return mealLogService.logMeal(request);
    }

    @GetMapping("/user/{userId}")
    public List<MealLogResponse> getMeals(@PathVariable Long userId) {
        return mealLogService.getMealsByUser(userId);
    }

    @GetMapping("/my/date/{date}")
    public List<MealLogResponse> getMyMealsByDate(@PathVariable String date) {
        return mealLogService.getMyMealsByDate(LocalDate.parse(date));
    }

    @GetMapping("/my")
    public List<MealLogResponse> getMyMeals() {
        return mealLogService.getMyMeals();
    }

    @DeleteMapping("/{mealId}")
    public void deleteMeal(@PathVariable Long mealId) {
        mealLogService.deleteMeal(mealId);
    }
}