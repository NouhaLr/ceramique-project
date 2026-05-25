package ceramique_backend.com.ceramique.controller;

import ceramique_backend.com.ceramique.model.Cart;
import ceramique_backend.com.ceramique.model.User;
import ceramique_backend.com.ceramique.repository.UserRepository;
import ceramique_backend.com.ceramique.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;
    private final UserRepository userRepository;

    private Long getUserId(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"))
                .getId();
    }

    @GetMapping
    public ResponseEntity<Cart> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(cartService.getCartByUserId(getUserId(userDetails)));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(@AuthenticationPrincipal UserDetails userDetails,
                                          @RequestParam Long productId,
                                          @RequestParam int quantity) {
        return ResponseEntity.ok(cartService.addToCart(getUserId(userDetails), productId, quantity));
    }

    @PutMapping("/update")
    public ResponseEntity<Cart> updateQuantity(@AuthenticationPrincipal UserDetails userDetails,
                                               @RequestParam Long productId,
                                               @RequestParam int quantity) {
        return ResponseEntity.ok(cartService.updateItemQuantity(getUserId(userDetails), productId, quantity));
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<Cart> removeFromCart(@AuthenticationPrincipal UserDetails userDetails,
                                               @PathVariable Long productId) {
        return ResponseEntity.ok(cartService.removeFromCart(getUserId(userDetails), productId));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(@AuthenticationPrincipal UserDetails userDetails) {
        cartService.clearCart(getUserId(userDetails));
        return ResponseEntity.noContent().build();
    }
}