import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Connectez-vous pour ajouter au panier');
      return;
    }
    try {
      await addToCart(product.id);
      toast.success('Ajouté au panier !');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur');
    }
  };

  return (
    <div style={styles.card}>
      <Link to={`/product/${product.id}`}>
        <img
          src={product.imageUrl || 'https://via.placeholder.com/300x200?text=Céramique'}
          alt={product.name}
          style={styles.img}
        />
      </Link>
      <div style={styles.body}>
        <span style={styles.category}>{product.category?.name}</span>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.desc}>{product.description?.substring(0, 80)}...</p>
        <div style={styles.footer}>
          <span style={styles.price}>{product.price.toFixed(2)} DT</span>
          <button
            onClick={handleAddToCart}
            style={styles.btn}
            disabled={!product.available || product.stock === 0}
          >
            {product.stock === 0 ? 'Rupture' : '+ Panier'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden',
    background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s',
  },
  img: { width: '100%', height: '200px', objectFit: 'cover' },
  body: { padding: '1rem' },
  category: {
    background: '#fef3e2', color: '#e67e22', padding: '2px 8px',
    borderRadius: '12px', fontSize: '0.75rem',
  },
  name: { margin: '0.5rem 0 0.3rem', color: '#2c3e50', fontSize: '1rem' },
  desc: { color: '#7f8c8d', fontSize: '0.85rem', margin: '0 0 0.8rem' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontWeight: 'bold', color: '#e67e22', fontSize: '1.1rem' },
  btn: {
    background: '#2c3e50', color: 'white', border: 'none',
    padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem',
  },
};