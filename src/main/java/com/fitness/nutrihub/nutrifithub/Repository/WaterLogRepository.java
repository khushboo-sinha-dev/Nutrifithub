package com.fitness.nutrihub.nutrifithub.Repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO;
import com.fitness.nutrihub.nutrifithub.Entity.WaterLog;

public interface WaterLogRepository extends JpaRepository<WaterLog,Long> {

    List<WaterLog> findByUser_Id(Long userId);

    List<WaterLog> findByUser_IdAndLogDate(Long userId, LocalDate date);

    @Query("""
SELECT new com.fitness.nutrihub.nutrifithub.DTO.WeeklyStatsDTO(
    w.logDate,
    SUM(w.glasses)
)
FROM WaterLog w
WHERE w.logDate >= :startDate AND w.user.id = :userId
GROUP BY w.logDate
ORDER BY w.logDate
""")
List<WeeklyStatsDTO> getWeeklyWater(@Param("startDate") LocalDate startDate, @Param("userId") Long userId);
}
