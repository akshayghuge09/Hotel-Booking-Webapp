package com.hotelmanagement.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hotelmanagement.dao.FoodDao;
import com.hotelmanagement.entity.Food;

import java.util.HashSet;
import java.util.Set;

@Service
public class FoodService {

    @Autowired
    private FoodDao foodDao;

    public Food addFood(Food food) {
        return foodDao.save(food);
    }

    public Set<Food> fetchAllFoods() {
        return new HashSet<>(foodDao.findAll());
    }

    public Food getFoodById(int foodId) {
        return foodDao.findById(foodId).orElse(null);
    }
    

}

