package com.fitness.nutrihub.nutrifithub.Service;

import java.time.LocalDate;
import java.util.List;

import com.fitness.nutrihub.nutrifithub.DTO.WaterLogRequest;
import com.fitness.nutrihub.nutrifithub.DTO.WaterLogResponse;

public interface WaterLogService {

     WaterLogResponse logWater(WaterLogRequest request);

    List<WaterLogResponse> getMyWaterLogs();

    List<WaterLogResponse> getMyWaterLogsByDate(LocalDate date);

    void deleteWater(Long id);
}
