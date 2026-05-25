package ceramique_backend.com.ceramique.dto;


import lombok.*;
import java.util.Set;

@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private Set<String> roles;
}