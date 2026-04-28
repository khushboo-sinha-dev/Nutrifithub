package com.fitness.nutrihub.nutrifithub.Service;

import com.fitness.nutrihub.nutrifithub.DTO.WorkoutLogRequest;
import com.fitness.nutrihub.nutrifithub.Entity.User;
import com.fitness.nutrihub.nutrifithub.Entity.WorkoutLog;
import com.fitness.nutrihub.nutrifithub.Repository.UserRepository;
import com.fitness.nutrihub.nutrifithub.Repository.WorkoutLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class WorkoutLogServiceImpl implements WorkoutLogService {

    @Autowired
    private WorkoutLogRepository workoutLogRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public WorkoutLog logWorkout(WorkoutLogRequest request) {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        WorkoutLog log = new WorkoutLog();
        log.setUser(user);
        log.setWorkoutName(request.getWorkoutName());
        log.setDurationMinutes(request.getDurationMinutes());
        log.setLogDate(LocalDate.now());

        return workoutLogRepository.save(log);
    }

    @Override
    public List<WorkoutLog> getMyWorkoutLogs() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email).orElseThrow();

        return workoutLogRepository.findByUser_Id(user.getId());
    }

    @Override
    public List<WorkoutLog> getMyWorkoutLogsByDate(LocalDate date) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email).orElseThrow();

        return workoutLogRepository
                .findByUser_IdAndLogDate(user.getId(), date);
    }

    @Override
    public void deleteWorkout(Long id) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email).orElseThrow();

        WorkoutLog log = workoutLogRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Log not found"));

        if (!log.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized delete");
        }

        workoutLogRepository.delete(log);
    }
}