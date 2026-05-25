package ceramique_backend.com.ceramique.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ProductDTO {

    @NotBlank(message = "Le nom est obligatoire")
    private String name;

    private String description;

    @NotNull
    @Min(value = 0, message = "Le prix doit être positif")
    private Double price;

    @Min(value = 0, message = "Le stock doit être positif")
    private int stock;

    private String imageUrl;

    @NotNull(message = "La catégorie est obligatoire")
    private Long categoryId;

    private boolean available = true;
}