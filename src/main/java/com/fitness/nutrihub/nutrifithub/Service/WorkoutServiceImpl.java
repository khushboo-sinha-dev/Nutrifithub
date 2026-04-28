package com.fitness.nutrihub.nutrifithub.Service;

import com.fitness.nutrihub.nutrifithub.DTO.WorkoutRequest;
import com.fitness.nutrihub.nutrifithub.Entity.Workout;
import com.fitness.nutrihub.nutrifithub.Repository.WorkoutRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorkoutServiceImpl implements WorkoutService {

    @Autowired
    private WorkoutRepository workoutRepository;

    @Override
    public Workout addWorkout(WorkoutRequest request) {
        Workout workout = new Workout();
        workout.setName(request.getName());
        workout.setCaloriesBurnPerMin(request.getCaloriesBurnPerMin());

        return workoutRepository.save(workout);
    }

    @Override
    public List<Workout> getAllWorkouts() {
        return workoutRepository.findAll();
    }

    @Override
    public Workout getWorkoutById(Long id) {
        return workoutRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workout not found"));
    }

    @Override
    public Workout updateWorkout(Long id, WorkoutRequest request) {
        Workout workout = getWorkoutById(id);

        workout.setName(request.getName());
        workout.setCaloriesBurnPerMin(request.getCaloriesBurnPerMin());

        return workoutRepository.save(workout);
    }

    @Override
    public void deleteWorkout(Long id) {
        Workout workout = getWorkoutById(id);
        workoutRepository.delete(workout);
    }
}