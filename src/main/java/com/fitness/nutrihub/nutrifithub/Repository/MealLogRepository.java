package com.fitness.nutrihub.nutrifithub.Repository;

import com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO;
import com.fitness.nutrihub.nutrifithub.Entity.MealLog;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MealLogRepository extends JpaRepository<MealLog,Long> {
     

    List<MealLog> findByUser_Id(Long userId);

    List<MealLog> findByUser_IdAndLogDate(Long userId, LocalDate logDate);

    @Query("""
SELECT new com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO(
    m.logDate,
    SUM(m.quantity * m.food.calories)
)
FROM MealLog m
WHERE m.logDate >= :startDate AND m.user.id = :userId
GROUP BY m.logDate
ORDER BY m.logDate
""")
List<WeeklyStatsDTO> getWeeklyCalories(@Param("startDate") LocalDate startDate, @Param("userId") Long userId);
}

