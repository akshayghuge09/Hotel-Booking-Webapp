package com.hotelmanagement.dao;



import org.springframework.data.jpa.repository.JpaRepository;
import com.hotelmanagement.entity.Food;

public interface FoodDao extends JpaRepository<Food, Integer> {
}

