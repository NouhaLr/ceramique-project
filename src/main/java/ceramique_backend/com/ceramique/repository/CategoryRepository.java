package ceramique_backend.com.ceramique.repository;

import ceramique_backend.com.ceramique.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    boolean existsByName(String name);
}