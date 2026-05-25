package ceramique_backend.com.ceramique.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "order_lines")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderLine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Order order;

    private Long productId;
    private String productName;
    private double unitPrice;
    private int quantity;
    private double subtotal;
}