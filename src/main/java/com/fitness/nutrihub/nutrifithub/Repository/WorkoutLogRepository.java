package com.fitness.nutrihub.nutrifithub.Repository;

import com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO;
import com.fitness.nutrihub.nutrifithub.Entity.WorkoutLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface WorkoutLogRepository extends JpaRepository<WorkoutLog, Long> {

    List<WorkoutLog> findByUser_Id(Long userId);

    List<WorkoutLog> findByUser_IdAndLogDate(Long userId, LocalDate date);
    @Query("""
SELECT new com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO(
    w.logDate,
    SUM(w.durationMinutes)
)
FROM WorkoutLog w
WHERE w.logDate >= :startDate AND w.user.id = :userId
GROUP BY w.logDate
ORDER BY w.logDate
""")
List<WeeklyStatsDTO> getWeeklyWorkout(@Param("startDate") LocalDate startDate, @Param("userId") Long userId);
}