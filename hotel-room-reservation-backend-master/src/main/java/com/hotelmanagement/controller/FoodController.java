package com.hotelmanagement.controller;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.hotelmanagement.entity.Food;
import com.hotelmanagement.entity.HotelFood;
import com.hotelmanagement.service.FoodService;
import com.hotelmanagement.service.HotelFoodService;

@RestController
@RequestMapping("api/food")
@CrossOrigin(origins = "http://localhost:3000")
public class FoodController {

    @Autowired
    private FoodService foodService;

    @Autowired
    private HotelFoodService hotelFoodService;

    @PostMapping("/add")
    public ResponseEntity<?> addFood(@RequestBody Food food) {
        return ResponseEntity.ok(foodService.addFood(food));
    }

    @GetMapping("/fetch")
    public ResponseEntity<?> fetchAllFoods() {
        return ResponseEntity.ok(foodService.fetchAllFoods());
    }

    @PostMapping("/hotel/add")
    public ResponseEntity<?> addFoodToHotel(@RequestBody HotelFood hotelFood) {
        return ResponseEntity.ok(hotelFoodService.addHotelFood(hotelFood));
    }

    @GetMapping("/hotel")
    public ResponseEntity<?> fetchAllFoodsByHotelId(@RequestParam("hotelId") int hotelId) {
        return ResponseEntity.ok(hotelFoodService.getHotelFoodsByHotelId(hotelId));
    }
    @GetMapping("/{id}")
    public ResponseEntity<?> getFoodById(@PathVariable("id") int id) {
        Food food = foodService.getFoodById(id);
        if (food != null) {
            return ResponseEntity.ok(food);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

}

