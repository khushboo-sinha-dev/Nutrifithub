package com.fitness.nutrihub.nutrifithub.Service;

import com.fitness.nutrihub.nutrifithub.Entity.User;
import com.fitness.nutrihub.nutrifithub.Repository.UserRepository;
import com.fitness.nutrihub.nutrifithub.Security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;


    public String login(String email, String password){
        Optional<User> user = userRepository.findByEmail(email);

        if(user.isPresent() && passwordEncoder.matches(password, user.get().getPassword())){
            return jwtUtil.generateToken(email);
        }

        throw new RuntimeException("Invalid credentials");
    }


    public User signup(User user){
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }


    public Optional<User> authenticateUser(String email, String password){
        Optional<User> user = userRepository.findByEmail(email);
        if(user.isPresent() && passwordEncoder.matches(password, user.get().getPassword())){
            return user;
        }
        return Optional.empty();
    }
}