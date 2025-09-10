package codinpad.controller;

import codinpad.model.StockItem;
import codinpad.repository.StockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private StockRepository stockRepository;

    @RequestMapping(value = "/addStock", method = {RequestMethod.GET, RequestMethod.POST})
    public String addStock(@RequestParam String productId, @RequestParam int qty) {
        StockItem item = stockRepository.findById(productId)
                .orElse(new StockItem(productId, 0));

        item.setAvailableQty(item.getAvailableQty() + qty);
        stockRepository.save(item);

        return "✅ Stock added: " + productId + " → Available: " + item.getAvailableQty();
    }

    @RequestMapping(value = "/reserveStock", method = {RequestMethod.GET, RequestMethod.POST})
    public ResponseEntity<String> reserveStock(@RequestParam String productId, @RequestParam int qty) {
        StockItem item = stockRepository.findById(productId).orElse(null);

        if (item == null || item.getAvailableQty() < qty) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("❌ Insufficient stock for " + productId);
        }

        item.setAvailableQty(item.getAvailableQty() - qty);
        item.setReservedQty(item.getReservedQty() + qty);
        stockRepository.save(item);

        String kafkaEvent = "{ \"productId\": \"" + productId + "\", \"qty\": " + qty + ", \"status\": \"RESERVED\" }";
        System.out.println("📢 [Kafka Pseudo-Producer] Sent event -> " + kafkaEvent);

        return ResponseEntity.ok("✅ Reserved " + qty + " units of " + productId +
                ", available: " + item.getAvailableQty() + ", reserved: " + item.getReservedQty());
    }

    @GetMapping
    public Map<String, Object> root() {
        return Map.of(
                "message", "Orders API",
                "endpoints", List.of(
                        "/orders/stock",
                        "/orders/addStock?productId=P123&qty=10",
                        "/orders/reserveStock?productId=P123&qty=1",
                        "/orders/ping"
                )
        );
    }

    @GetMapping("/stock")
    public List<Map<String, Object>> getStock() {
        List<StockItem> allItems = stockRepository.findAll();

        return allItems.stream().map(item -> {
            Map<String, Object> stockMap = new HashMap<>();
            stockMap.put("productId", item.getProductId());
            stockMap.put("availableQty", item.getAvailableQty());
            stockMap.put("reservedQty", item.getReservedQty());
            return stockMap;
        }).collect(Collectors.toList());
    }

    @GetMapping("/ping")
    public String ping() {
        return "✅ MongoDB-based OrderController is active!";
    }
}
