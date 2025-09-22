package com.hotelmanagement.entity;


import javax.persistence.*;
import java.math.BigDecimal;

@Entity
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String foodName;

    private String foodDescription;

    private BigDecimal foodPrice;

    // Constructors
    public Food() {}

    public Food(String foodName, String foodDescription, BigDecimal foodPrice) {
        this.foodName = foodName;
        this.foodDescription = foodDescription;
        this.foodPrice = foodPrice;
    }

    // Getters & Setters
    public int getId() { return id; }

    public void setId(int id) { this.id = id; }

    public String getFoodName() { return foodName; }

    public void setFoodName(String foodName) { this.foodName = foodName; }

    public String getFoodDescription() { return foodDescription; }

    public void setFoodDescription(String foodDescription) { this.foodDescription = foodDescription; }

    public BigDecimal getFoodPrice() { return foodPrice; }

    public void setFoodPrice(BigDecimal foodPrice) { this.foodPrice = foodPrice; }
}

