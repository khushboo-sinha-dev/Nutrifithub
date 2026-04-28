package com.fitness.nutrihub.nutrifithub.Service;

import com.fitness.nutrihub.nutrifithub.DTO.UpdateProfileRequest;
import com.fitness.nutrihub.nutrifithub.DTO.UserProfileResponse;

public interface UserService {
     UserProfileResponse getMyProfile();

    UserProfileResponse updateProfile(UpdateProfileRequest req);
}
