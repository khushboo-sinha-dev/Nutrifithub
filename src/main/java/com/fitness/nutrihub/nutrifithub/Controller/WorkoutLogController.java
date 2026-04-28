package com.fitness.nutrihub.nutrifithub.Controller;

import com.fitness.nutrihub.nutrifithub.DTO.WorkoutLogRequest;
import com.fitness.nutrihub.nutrifithub.Entity.WorkoutLog;
import com.fitness.nutrihub.nutrifithub.Service.WorkoutLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/workoutlog")
public class WorkoutLogController {

    @Autowired
    private WorkoutLogService workoutLogService;

    @PostMapping("/log")
    public WorkoutLog logWorkout(@RequestBody WorkoutLogRequest request) {
        return workoutLogService.logWorkout(request);
    }

    @DeleteMapping("/{id}")
    public void deleteWorkout(@PathVariable Long id) {
        workoutLogService.deleteWorkout(id);
    }

    @GetMapping("/my")
    public List<WorkoutLog> getMyLogs() {
        return workoutLogService.getMyWorkoutLogs();
    }

    @GetMapping("/my/date/{date}")
    public List<WorkoutLog> getMyLogsByDate(@PathVariable String date) {
        return workoutLogService.getMyWorkoutLogsByDate(LocalDate.parse(date));
    }
}