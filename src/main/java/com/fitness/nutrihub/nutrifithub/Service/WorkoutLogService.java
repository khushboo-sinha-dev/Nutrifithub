package com.fitness.nutrihub.nutrifithub.Service;

import com.fitness.nutrihub.nutrifithub.DTO.WorkoutLogRequest;
import com.fitness.nutrihub.nutrifithub.Entity.WorkoutLog;

import java.time.LocalDate;
import java.util.List;

public interface WorkoutLogService {

    WorkoutLog logWorkout(WorkoutLogRequest request);

    void deleteWorkout(Long id);

    List<WorkoutLog> getMyWorkoutLogs();

    List<WorkoutLog> getMyWorkoutLogsByDate(LocalDate date);
}