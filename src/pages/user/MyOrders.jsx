import { useEffect, useState } from 'react';
import api from '../../api/axios';

const statusColors = {
  PENDING: '#f39c12',
  CONFIRMED: '#3498db',
  SHIPPED: '#9b59b6',
  DELIVERED: '#27ae60',
  CANCELLED: '#e74c3c',
};

const statusLabels = {
  PENDING: 'En attente',
  CONFIRMED: 'Confirmée',
  SHIPPED: 'Expédiée',
  DELIVERED: 'Livrée',
  CANCELLED: 'Annulée',
};

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then(r => {
      setOrders(r.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Chargement...</div>;

  if (orders.length === 0) {
    return <div style={{ textAlign: 'center', padding: '5rem', color: '#555' }}>
      <h2>Vous n'avez pas encore de commandes</h2>
    </div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Mes Commandes</h1>
      {orders.map(order => (
        <div key={order.id} style={styles.card}>
          <div style={styles.cardHeader}>
            <div>
              <span style={styles.orderId}>Commande #{order.id.slice(-8).toUpperCase()}</span>
              <span style={styles.date}>
                {new Date(order.createdAt).toLocaleDateString('fr-FR')}
              </span>
            </div>
            <span style={{ ...styles.status, background: statusColors[order.status] + '22', color: statusColors[order.status] }}>
              {statusLabels[order.status]}
            </span>
          </div>

          <div style={styles.lines}>
            {order.orderLines.map((line, i) => (
              <div key={i} style={styles.line}>
                <span>{line.productName} × {line.quantity}</span>
                <span>{line.subtotal.toFixed(2)} DT</span>
              </div>
            ))}
          </div>

          <div style={styles.cardFooter}>
            <span style={styles.address}>📍 {order.shippingAddress}</span>
            <span style={styles.total}>Total : <strong style={{ color: '#e67e22' }}>{order.totalAmount.toFixed(2)} DT</strong></span>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '900px', margin: '0 auto' },
  title: { color: '#2c3e50', marginBottom: '2rem' },
  card: { background: 'white', borderRadius: '8px', marginBottom: '1.5rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', overflow: 'hidden' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: '1px solid #f0f0f0' },
  orderId: { fontWeight: 'bold', color: '#2c3e50', marginRight: '1rem' },
  date: { color: '#7f8c8d', fontSize: '0.85rem' },
  status: { padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
  lines: { padding: '1rem 1.5rem' },
  line: { display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', color: '#555', fontSize: '0.9rem' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', background: '#f9f9f9', borderTop: '1px solid #f0f0f0' },
  address: { color: '#7f8c8d', fontSize: '0.85rem' },
  total: { color: '#2c3e50' },
};