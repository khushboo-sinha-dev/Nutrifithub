package com.fitness.nutrihub.nutrifithub.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO;
import com.fitness.nutrihub.nutrifithub.Entity.User;
import com.fitness.nutrihub.nutrifithub.Repository.MealLogRepository;
import com.fitness.nutrihub.nutrifithub.Repository.UserRepository;
import com.fitness.nutrihub.nutrifithub.Repository.WorkoutLogRepository;
import com.fitness.nutrihub.nutrifithub.Repository.WaterLogRepository;

@Service
public class ReportService {

    @Autowired
    private MealLogRepository mealLogRepository;

    @Autowired
    private WorkoutLogRepository workoutLogRepository;

    @Autowired
    private WaterLogRepository waterLogRepository;

    @Autowired
    private UserRepository userRepository;

    private User getLoggedUser() {
        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow();
    }

    public Map<String, Object> getWeeklyReport() {
        User currentUser = getLoggedUser();
        LocalDate startDate = LocalDate.now().minusDays(6);

        List<WeeklyStatsDTO> meals =
                mealLogRepository.getWeeklyCalories(startDate, currentUser.getId());

        List<WeeklyStatsDTO> workouts =
                workoutLogRepository.getWeeklyWorkout(startDate, currentUser.getId());

        List<WeeklyStatsDTO> water =
                waterLogRepository.getWeeklyWater(startDate, currentUser.getId());

        Map<String, Object> result = new HashMap<>();
        result.put("meals", meals);
        result.put("workouts", workouts);
        result.put("water", water);

        return result;
    }
}