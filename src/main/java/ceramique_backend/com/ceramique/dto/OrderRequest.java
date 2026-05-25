package ceramique_backend.com.ceramique.dto;


import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OrderRequest {

    @NotBlank(message = "L'adresse de livraison est obligatoire")
    private String shippingAddress;
}