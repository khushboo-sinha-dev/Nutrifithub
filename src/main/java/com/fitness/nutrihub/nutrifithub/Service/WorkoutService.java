package com.fitness.nutrihub.nutrifithub.Service;


import com.fitness.nutrihub.nutrifithub.DTO.WorkoutRequest;
import com.fitness.nutrihub.nutrifithub.Entity.Workout;

import java.util.List;

public interface WorkoutService {

    Workout addWorkout(WorkoutRequest request);

    List<Workout> getAllWorkouts();

    Workout getWorkoutById(Long id);

    Workout updateWorkout(Long id, WorkoutRequest request);

    void deleteWorkout(Long id);
}
