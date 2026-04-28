package com.fitness.nutrihub.nutrifithub.Controller;

import com.fitness.nutrihub.nutrifithub.DTO.WorkoutRequest;
import com.fitness.nutrihub.nutrifithub.Entity.Workout;
import com.fitness.nutrihub.nutrifithub.Service.WorkoutService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/workout")
public class WorkoutController {

    @Autowired
    private WorkoutService workoutService;

    @PostMapping("/add")
    public Workout addWorkout(@RequestBody WorkoutRequest request){
        return workoutService.addWorkout(request);
    }

    @GetMapping("/all")
    public List<Workout> getAllWorkouts(){
        return workoutService.getAllWorkouts();
    }

    @GetMapping("/{id}")
    public Workout getWorkoutById(@PathVariable Long id){
        return workoutService.getWorkoutById(id);
    }

    @PutMapping("/update/{id}")
    public Workout updateWorkout(@PathVariable Long id,
                                 @RequestBody WorkoutRequest request){
        return workoutService.updateWorkout(id, request);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteWorkout(@PathVariable Long id){
        workoutService.deleteWorkout(id);
        return "Workout deleted successfully";
    }
}