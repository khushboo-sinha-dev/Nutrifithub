package com.fitness.nutrihub.nutrifithub.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fitness.nutrihub.nutrifithub.DTO.UpdateProfileRequest;
import com.fitness.nutrihub.nutrifithub.DTO.UserProfileResponse;
import com.fitness.nutrihub.nutrifithub.Service.UserService;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/me")
    public UserProfileResponse getProfile() {
        return userService.getMyProfile();
    }

    @PutMapping("/profile")
    public UserProfileResponse updateProfile(
            @RequestBody UpdateProfileRequest req) {
        return userService.updateProfile(req);
    }
}
