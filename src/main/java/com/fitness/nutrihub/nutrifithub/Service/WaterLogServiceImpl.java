package com.fitness.nutrihub.nutrifithub.Service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fitness.nutrihub.nutrifithub.DTO.WaterLogRequest;
import com.fitness.nutrihub.nutrifithub.DTO.WaterLogResponse;
import com.fitness.nutrihub.nutrifithub.Entity.User;
import com.fitness.nutrihub.nutrifithub.Entity.WaterLog;
import com.fitness.nutrihub.nutrifithub.Repository.UserRepository;
import com.fitness.nutrihub.nutrifithub.Repository.WaterLogRepository;

@Service
public class WaterLogServiceImpl   implements WaterLogService {

    @Autowired
    private WaterLogRepository waterLogRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public WaterLogResponse logWater(WaterLogRequest request) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        WaterLog log = new WaterLog();
        log.setUser(user);
        log.setGlasses(request.getGlasses());
        log.setLogDate(LocalDate.now());

        WaterLog saved = waterLogRepository.save(log);

        WaterLogResponse res = new WaterLogResponse();
        res.setId(saved.getId());
        res.setGlasses(saved.getGlasses());
        res.setLogDate(saved.getLogDate());

        return res;
    }

    @Override
    public List<WaterLogResponse> getMyWaterLogs() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email).orElseThrow();

        return waterLogRepository.findByUser_Id(user.getId())
                .stream().map(this::map).toList();
    }

    @Override
    public List<WaterLogResponse> getMyWaterLogsByDate(LocalDate date) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email).orElseThrow();

        return waterLogRepository
                .findByUser_IdAndLogDate(user.getId(),date)
                .stream().map(this::map).toList();
    }

    @Override
    public void deleteWater(Long id) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email).orElseThrow();

        WaterLog log = waterLogRepository.findById(id)
                .orElseThrow();

        if(!log.getUser().getId().equals(user.getId()))
            throw new RuntimeException("Unauthorized");

        waterLogRepository.delete(log);
    }

    private WaterLogResponse map(WaterLog log){
        WaterLogResponse r = new WaterLogResponse();
        r.setId(log.getId());
        r.setGlasses(log.getGlasses());
        r.setLogDate(log.getLogDate());
        return r;
    }
}
