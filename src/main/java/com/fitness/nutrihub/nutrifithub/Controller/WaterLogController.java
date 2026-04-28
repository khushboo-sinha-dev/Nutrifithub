package com.fitness.nutrihub.nutrifithub.Controller;

import com.fitness.nutrihub.nutrifithub.DTO.WaterLogRequest;
import com.fitness.nutrihub.nutrifithub.DTO.WaterLogResponse;
import com.fitness.nutrihub.nutrifithub.Service.WaterLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/waterlog")
public class WaterLogController {

    @Autowired
    private WaterLogService waterLogService;

    @PostMapping
    public WaterLogResponse logWater(@RequestBody WaterLogRequest req){
        return waterLogService.logWater(req);
    }

    @GetMapping("/my")
    public List<WaterLogResponse> getMyLogs(){
        return waterLogService.getMyWaterLogs();
    }

    @GetMapping("/my/date/{date}")
    public List<WaterLogResponse> getMyLogsByDate(@PathVariable String date){
        return waterLogService.getMyWaterLogsByDate(LocalDate.parse(date));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        waterLogService.deleteWater(id);
    }
}