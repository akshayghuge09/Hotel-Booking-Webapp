package com.hotelmanagement.dao;



import org.springframework.data.jpa.repository.JpaRepository;
import com.hotelmanagement.entity.HotelFood;
import java.util.List;

public interface HotelFoodDao extends JpaRepository<HotelFood, Integer> {
    List<HotelFood> findByHotelId(int hotelId);
}

