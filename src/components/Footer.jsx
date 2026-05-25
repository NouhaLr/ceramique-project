export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 Céramique Artisanale — Tous droits réservés</p>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: 'center', padding: '1.5rem', background: '#2c3e50',
    color: '#bdc3c7', marginTop: '2rem',
  },
};