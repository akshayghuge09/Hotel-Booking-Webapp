package com.hotelmanagement.controller;

import java.util.HashMap;
import java.util.Map;



import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.razorpay.Order;

import com.razorpay.RazorpayClient;

@RestController
@RequestMapping("api/user")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

	@Value("${razorpay.key_id}")
	private String razorpayKeyId;

	@Value("${razorpay.key_secret}")
	private String razorpayKeySecret;
	
	
	@PostMapping("/payment/create-order")
	public ResponseEntity<Map<String, Object>> createOrder(@RequestBody Map<String, Object> data) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        int amount = (int) data.get("amount"); // in paise
	        RazorpayClient client = new RazorpayClient(razorpayKeyId, razorpayKeySecret);

	        JSONObject orderRequest = new JSONObject();
	        orderRequest.put("amount", amount);
	        orderRequest.put("currency", "INR");
	        orderRequest.put("receipt", "txn_123456");

	        Order order = client.orders.create(orderRequest);

	        response.put("id", order.get("id"));
	        response.put("currency", order.get("currency"));
	        response.put("amount", order.get("amount"));
	        return ResponseEntity.ok(response);

	    } catch (Exception e) {
	        e.printStackTrace();
	        response.put("error", e.getMessage());
	        return ResponseEntity.status(500).body(response);
	    }
	}


}
