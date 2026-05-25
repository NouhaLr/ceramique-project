import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Déconnexion réussie');
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🏺 Céramique Artisanale</Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Accueil</Link>
        <Link to="/catalogue" style={styles.link}>Catalogue</Link>

        {user && (
          <>
            <Link to="/cart" style={styles.link}>
              🛒 Panier {cartCount > 0 && (
                <span style={styles.badge}>{cartCount}</span>
              )}
            </Link>
            <Link to="/my-orders" style={styles.link}>Mes commandes</Link>
          </>
        )}

        {isAdmin() && (
          <Link to="/admin" style={{ ...styles.link, color: '#e67e22' }}>
            Admin
          </Link>
        )}

        {user ? (
          <div style={styles.userArea}>
            <span style={styles.userName}>
              {user.firstName} {user.lastName}
            </span>
            <button onClick={handleLogout} style={styles.btn}>
              Déconnexion
            </button>
          </div>
        ) : (
          <div style={styles.userArea}>
            <Link to="/signin" style={styles.link}>Connexion</Link>
            <Link to="/signup" style={styles.btnLink}>S'inscrire</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '1rem 2rem', background: '#2c3e50', color: 'white',
    position: 'sticky', top: 0, zIndex: 100,
  },
  brand: { color: 'white', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 'bold' },
  links: { display: 'flex', alignItems: 'center', gap: '1.2rem' },
  link: { color: 'white', textDecoration: 'none', fontSize: '0.95rem' },
  btnLink: {
    color: 'white', textDecoration: 'none', background: '#e67e22',
    padding: '0.4rem 1rem', borderRadius: '4px', fontSize: '0.9rem',
  },
  btn: {
    background: '#e74c3c', color: 'white', border: 'none',
    padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer',
  },
  badge: {
    background: '#e74c3c', color: 'white', borderRadius: '50%',
    padding: '0 6px', fontSize: '0.75rem', marginLeft: '4px',
  },
  userArea: { display: 'flex', alignItems: 'center', gap: '0.8rem' },
  userName: { color: '#bdc3c7', fontSize: '0.9rem' },
};