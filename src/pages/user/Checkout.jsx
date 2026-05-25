import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function Checkout() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/orders', { shippingAddress: address });
      clearCart();
      toast.success('Commande passée avec succès ! Vérifiez votre email.');
      navigate('/my-orders');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Finaliser la commande</h1>

      <div style={styles.layout}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.sectionTitle}>Adresse de livraison</h2>
          <textarea
            value={address}
            onChange={e => setAddress(e.target.value)}
            style={styles.textarea}
            placeholder="Numéro, rue, ville, code postal..."
            required
            rows={4}
          />
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Traitement...' : '✓ Confirmer la commande'}
          </button>
        </form>

        <div style={styles.summary}>
          <h2 style={styles.sectionTitle}>Récapitulatif</h2>
          {cart?.items?.map(item => (
            <div key={item.productId} style={styles.summaryItem}>
              <span>{item.productName} × {item.quantity}</span>
              <span>{(item.price * item.quantity).toFixed(2)} DT</span>
            </div>
          ))}
          <div style={styles.total}>
            <strong>Total</strong>
            <strong style={{ color: '#e67e22' }}>{cart?.total?.toFixed(2)} DT</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '900px', margin: '0 auto' },
  title: { color: '#2c3e50', marginBottom: '2rem' },
  layout: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' },
  form: {},
  sectionTitle: { color: '#2c3e50', marginTop: 0 },
  textarea: { width: '100%', padding: '0.8rem', fontSize: '1rem', border: '1px solid #ddd', borderRadius: '8px', resize: 'vertical', boxSizing: 'border-box' },
  btn: { marginTop: '1rem', width: '100%', padding: '1rem', background: '#27ae60', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' },
  summary: { background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', alignSelf: 'start' },
  summaryItem: { display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f0f0f0', color: '#555', fontSize: '0.9rem' },
  total: { display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '1.1rem' },
};