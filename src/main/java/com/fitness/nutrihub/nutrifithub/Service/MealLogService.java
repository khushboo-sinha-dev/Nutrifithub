package com.fitness.nutrihub.nutrifithub.Service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fitness.nutrihub.nutrifithub.DTO.MealLogResponse;
import com.fitness.nutrihub.nutrifithub.DTO.MealRequest;
import com.fitness.nutrihub.nutrifithub.Entity.Food;
import com.fitness.nutrihub.nutrifithub.Entity.MealLog;
import com.fitness.nutrihub.nutrifithub.Entity.User;
import com.fitness.nutrihub.nutrifithub.Repository.FoodRepository;
import com.fitness.nutrihub.nutrifithub.Repository.MealLogRepository;
import com.fitness.nutrihub.nutrifithub.Repository.UserRepository;

@Service
public class MealLogService {

    @Autowired
    private MealLogRepository mealLogRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FoodRepository foodRepository;

    public MealLogResponse logMeal(MealRequest request) {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Food food = foodRepository.findById(request.getFoodId())
                .orElseThrow(() -> new RuntimeException("Food not found"));

        MealLog log = new MealLog();
        log.setUser(user);
        log.setFood(food);
        log.setQuantity(request.getQuantity());
        log.setMealType(request.getMealType());
        log.setLogDate(LocalDate.now());

        MealLog saved = mealLogRepository.save(log);

        return mapToResponse(saved);
    }

    public List<MealLogResponse> getMealsByUser(Long userId) {

        return mealLogRepository.findByUser_Id(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

  public List<MealLogResponse> getMyMealsByDate(LocalDate date){

    String email = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getName();

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return mealLogRepository
            .findByUser_IdAndLogDate(user.getId(), date)
            .stream()
            .map(this::mapToResponse)
            .toList();
}

    private MealLogResponse mapToResponse(MealLog log) {

        MealLogResponse res = new MealLogResponse();

        res.setId(log.getId());
        res.setFoodName(log.getFood().getName());
        res.setCalories(log.getFood().getCalories());
        res.setQuantity(log.getQuantity());
        res.setMealType(log.getMealType());
        res.setLogDate(log.getLogDate());

        return res;
    }

    public List<MealLogResponse> getMyMeals() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return mealLogRepository.findByUser_Id(user.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public void deleteMeal(Long mealId) {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        MealLog log = mealLogRepository.findById(mealId)
                .orElseThrow(() -> new RuntimeException("Meal not found"));

        if (!log.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You cannot delete this meal");
        }

        mealLogRepository.delete(log);
    }
}