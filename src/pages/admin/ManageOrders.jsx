import { useEffect, useState } from 'react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const statusColors = { PENDING: '#f39c12', CONFIRMED: '#3498db', SHIPPED: '#9b59b6', DELIVERED: '#27ae60', CANCELLED: '#e74c3c' };
const statusLabels = { PENDING: 'En attente', CONFIRMED: 'Confirmée', SHIPPED: 'Expédiée', DELIVERED: 'Livrée', CANCELLED: 'Annulée' };

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [expanded, setExpanded] = useState(null);

  const fetchOrders = () => api.get('/admin/orders').then(r => setOrders(r.data));
  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (orderId, status) => {
    await api.put(`/admin/orders/${orderId}/status?status=${status}`);
    toast.success('Statut mis à jour');
    fetchOrders();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Gestion des Commandes</h1>

      {orders.map(order => (
        <div key={order.id} style={styles.card}>
          <div style={styles.cardHeader} onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
            <div>
              <span style={styles.orderId}>#{order.id.slice(-8).toUpperCase()}</span>
              <span style={styles.userName}>{order.userName}</span>
              <span style={styles.date}>{new Date(order.createdAt).toLocaleDateString('fr-FR')}</span>
            </div>
            <div style={styles.headerRight}>
              <strong style={{ color: '#e67e22' }}>{order.totalAmount.toFixed(2)} DT</strong>
              <select
                value={order.status}
                onChange={(e) => { e.stopPropagation(); handleStatusChange(order.id, e.target.value); }}
                style={{ ...styles.statusSelect, borderColor: statusColors[order.status] }}
                onClick={e => e.stopPropagation()}
              >
                {STATUSES.map(s => (
                  <option key={s} value={s}>{statusLabels[s]}</option>
                ))}
              </select>
              <span>{expanded === order.id ? '▲' : '▼'}</span>
            </div>
          </div>

          {expanded === order.id && (
            <div style={styles.details}>
              <p style={styles.address}>📍 {order.shippingAddress}</p>
              <p style={styles.email}>✉️ {order.userEmail}</p>
              <table style={styles.linesTable}>
                <thead>
                  <tr style={{ background: '#f5f5f5' }}>
                    <th style={styles.lth}>Produit</th>
                    <th style={styles.lth}>Qté</th>
                    <th style={styles.lth}>Prix unit.</th>
                    <th style={styles.lth}>Sous-total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.orderLines.map((line, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                      <td style={styles.ltd}>{line.productName}</td>
                      <td style={styles.ltd}>{line.quantity}</td>
                      <td style={styles.ltd}>{line.unitPrice.toFixed(2)} DT</td>
                      <td style={styles.ltd}>{line.subtotal.toFixed(2)} DT</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1100px', margin: '0 auto' },
  title: { color: '#2c3e50', marginBottom: '2rem' },
  card: { background: 'white', borderRadius: '8px', marginBottom: '1rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', cursor: 'pointer' },
  orderId: { fontWeight: 'bold', color: '#2c3e50', marginRight: '1rem' },
  userName: { color: '#555', marginRight: '1rem' },
  date: { color: '#7f8c8d', fontSize: '0.85rem' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '1rem' },
  statusSelect: { padding: '4px 8px', borderRadius: '4px', border: '2px solid', cursor: 'pointer', fontWeight: 'bold' },
  details: { padding: '0 1.5rem 1.5rem', borderTop: '1px solid #f0f0f0' },
  address: { color: '#555', margin: '1rem 0 0.3rem', fontSize: '0.9rem' },
  email: { color: '#7f8c8d', margin: '0 0 1rem', fontSize: '0.85rem' },
  linesTable: { width: '100%', borderCollapse: 'collapse' },
  lth: { padding: '0.6rem 1rem', textAlign: 'left', fontSize: '0.85rem', color: '#555' },
  ltd: { padding: '0.6rem 1rem', fontSize: '0.9rem', color: '#555' },
};