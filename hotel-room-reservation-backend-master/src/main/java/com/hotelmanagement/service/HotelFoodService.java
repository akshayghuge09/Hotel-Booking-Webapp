package com.hotelmanagement.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hotelmanagement.dao.HotelFoodDao;
import com.hotelmanagement.entity.HotelFood;
import java.util.List;

@Service
public class HotelFoodService {

    @Autowired
    private HotelFoodDao hotelFoodDao;

    public List<HotelFood> getHotelFoodsByHotelId(int hotelId) {
        return this.hotelFoodDao.findByHotelId(hotelId);
    }

    public HotelFood addHotelFood(HotelFood hotelFood) {
        return this.hotelFoodDao.save(hotelFood);
    }
}
