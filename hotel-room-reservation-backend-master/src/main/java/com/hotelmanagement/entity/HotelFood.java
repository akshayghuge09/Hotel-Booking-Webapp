package com.hotelmanagement.entity;



import javax.persistence.*;

@Entity
public class HotelFood {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int hotelId;

    private int foodId;

    // Getters & Setters
    public int getId() { return id; }

    public void setId(int id) { this.id = id; }

    public int getHotelId() { return hotelId; }

    public void setHotelId(int hotelId) { this.hotelId = hotelId; }

    public int getFoodId() { return foodId; }

    public void setFoodId(int foodId) { this.foodId = foodId; }
}

