package com.fitness.nutrihub.nutrifithub.DTO;

import lombok.Data;

    @Data
    public class SignupRequest {

        private String name;

        private String email;

        private String password;

        private Integer age;

        private String gender;

        private Double height;

        private Double weight;

        private String goal;

    }

