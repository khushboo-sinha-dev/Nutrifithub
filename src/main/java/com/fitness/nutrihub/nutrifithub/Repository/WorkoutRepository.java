package com.fitness.nutrihub.nutrifithub.Repository;

import com.fitness.nutrihub.nutrifithub.Entity.Workout;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WorkoutRepository extends JpaRepository<Workout,Long> {
}