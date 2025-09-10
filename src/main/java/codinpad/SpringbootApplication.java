package codinpad;

import codinpad.model.StockItem;
import codinpad.repository.StockRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class SpringbootApplication {

    public static void main(String[] args) {
        SpringApplication.run(SpringbootApplication.class, args);
        System.out.println("✅ Spring Boot started successfully!");
        System.out.println("➡ Try endpoints like:");
        System.out.println("➡ POST /orders/addStock?productId=P123&qty=10");
        System.out.println("➡ POST /orders/reserveStock?productId=P123&qty=5");
        System.out.println("➡ GET  /orders/stock");
    }

    @Bean
    CommandLineRunner seedStock(StockRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new StockItem("P123", 25));
                repo.save(new StockItem("P456", 12));
                repo.save(new StockItem("P789", 5));
                System.out.println("🌱 Seeded demo stock items: P123, P456, P789");
            }
        };
    }
}
