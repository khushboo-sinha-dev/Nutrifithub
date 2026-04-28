package com.fitness.nutrihub.nutrifithub.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fitness.nutrihub.nutrifithub.DTO.UpdateProfileRequest;
import com.fitness.nutrihub.nutrifithub.DTO.UserProfileResponse;
import com.fitness.nutrihub.nutrifithub.Entity.User;
import com.fitness.nutrihub.nutrifithub.Repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    private User getLoggedUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow();
    }

    @Override
    public UserProfileResponse getMyProfile() {

        User u = getLoggedUser();
        return map(u);
    }

    @Override
    public UserProfileResponse updateProfile(UpdateProfileRequest req) {

        User u = getLoggedUser();

        u.setAge(req.getAge());
        u.setHeight(req.getHeight());
        u.setWeight(req.getWeight());
        u.setGender(req.getGender());
        u.setFitnessGoal(req.getFitnessGoal());
        u.setDailyCalorieGoal(req.getDailyCalorieGoal());
        u.setDailyWaterGoal(req.getDailyWaterGoal());

        userRepository.save(u);

        return map(u);
    }

    private UserProfileResponse map(User u) {

        UserProfileResponse r = new UserProfileResponse();

        r.setName(u.getName());
        r.setEmail(u.getEmail());
        r.setAge(u.getAge());
        r.setHeight(u.getHeight());
        r.setWeight(u.getWeight());
        r.setGender(u.getGender());
        r.setFitnessGoal(u.getFitnessGoal());
        r.setDailyCalorieGoal(u.getDailyCalorieGoal());
        r.setDailyWaterGoal(u.getDailyWaterGoal());

        return r;
    }
}
