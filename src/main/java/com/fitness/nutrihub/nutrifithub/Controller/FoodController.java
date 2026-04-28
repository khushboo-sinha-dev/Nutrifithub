package com.fitness.nutrihub.nutrifithub.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fitness.nutrihub.nutrifithub.Entity.Food;
import com.fitness.nutrihub.nutrifithub.Repository.FoodRepository;


@RestController
@RequestMapping("/food")
@CrossOrigin("*")
public class FoodController {

    @Autowired
    private FoodRepository foodRepository;

    @GetMapping
    public List<Food> getAllFood(){
        return foodRepository.findAll();
    }

}
