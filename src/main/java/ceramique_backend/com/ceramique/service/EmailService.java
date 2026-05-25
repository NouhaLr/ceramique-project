package ceramique_backend.com.ceramique.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Async
    public void sendWelcomeEmail(String toEmail, String firstName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Bienvenue chez Céramique Artisanale !");
            message.setText(
                    "Bonjour " + firstName + ",\n\n" +
                            "Bienvenue sur notre boutique de céramiques artisanales !\n" +
                            "Votre compte a été créé avec succès.\n\n" +
                            "Cordialement,\nL'équipe Céramique Artisanale"
            );
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Erreur email bienvenue : " + e.getMessage());
        }
    }

    @Async
    public void sendOrderConfirmationEmail(String toEmail, String userName,
                                           Long orderId, double total) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Confirmation de votre commande #" + orderId);
            message.setText(
                    "Bonjour " + userName + ",\n\n" +
                            "Votre commande a été confirmée !\n" +
                            "Numéro : #" + orderId + "\n" +
                            "Total : " + String.format("%.2f", total) + " DT\n\n" +
                            "Merci pour votre confiance !\n\n" +
                            "Cordialement,\nL'équipe Céramique Artisanale"
            );
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Erreur email commande : " + e.getMessage());
        }
    }
}