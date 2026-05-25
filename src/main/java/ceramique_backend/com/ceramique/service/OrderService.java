package ceramique_backend.com.ceramique.service;

import ceramique_backend.com.ceramique.dto.OrderRequest;
import ceramique_backend.com.ceramique.model.*;
import ceramique_backend.com.ceramique.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartService cartService;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final EmailService emailService;

    public Order placeOrder(Long userId, OrderRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        Cart cart = cartService.getCartByUserId(userId);

        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Le panier est vide");
        }

        Order order = Order.builder()
                .userId(userId)
                .userEmail(user.getEmail())
                .userName(user.getFirstName() + " " + user.getLastName())
                .shippingAddress(request.getShippingAddress())
                .status(Order.OrderStatus.PENDING)
                .orderLines(new ArrayList<>())
                .build();

        Order savedOrder = orderRepository.save(order);

        List<OrderLine> lines = new ArrayList<>();
        double total = 0;

        for (CartItem item : cart.getItems()) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Produit non trouvé"));

            if (product.getStock() < item.getQuantity()) {
                throw new RuntimeException("Stock insuffisant pour : " + product.getName());
            }

            product.setStock(product.getStock() - item.getQuantity());
            productRepository.save(product);

            double subtotal = item.getPrice() * item.getQuantity();
            total += subtotal;

            OrderLine line = OrderLine.builder()
                    .order(savedOrder)
                    .productId(item.getProductId())
                    .productName(item.getProductName())
                    .unitPrice(item.getPrice())
                    .quantity(item.getQuantity())
                    .subtotal(subtotal)
                    .build();
            lines.add(line);
        }

        savedOrder.setOrderLines(lines);
        savedOrder.setTotalAmount(total);
        Order finalOrder = orderRepository.save(savedOrder);

        cartService.clearCart(userId);

        emailService.sendOrderConfirmationEmail(
                user.getEmail(), user.getFirstName(),
                finalOrder.getId(), total
        );

        return finalOrder;
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public Order updateOrderStatus(Long orderId, Order.OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée"));
        order.setStatus(status);
        return orderRepository.save(order);
    }
}