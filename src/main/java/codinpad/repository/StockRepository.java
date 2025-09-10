package codinpad.repository;

import codinpad.model.StockItem;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StockRepository extends MongoRepository<StockItem, String> {
}
