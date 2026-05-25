import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, users: 0, orders: 0, categories: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/admin/products'),
      api.get('/admin/users'),
      api.get('/admin/orders'),
      api.get('/categories/public'),
    ]).then(([p, u, o, c]) => {
      setStats({
        products: p.data.length,
        users: u.data.length,
        orders: o.data.length,
        categories: c.data.length,
      });
    });
  }, []);

  const cards = [
    { label: 'Produits', count: stats.products, icon: '🏺', link: '/admin/products', color: '#3498db' },
    { label: 'Catégories', count: stats.categories, icon: '📁', link: '/admin/categories', color: '#9b59b6' },
    { label: 'Utilisateurs', count: stats.users, icon: '👥', link: '/admin/users', color: '#27ae60' },
    { label: 'Commandes', count: stats.orders, icon: '📦', link: '/admin/orders', color: '#e67e22' },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard Admin</h1>
      <div style={styles.grid}>
        {cards.map(card => (
          <Link key={card.label} to={card.link} style={{ ...styles.card, borderTop: `4px solid ${card.color}` }}>
            <div style={styles.cardIcon}>{card.icon}</div>
            <div>
              <div style={{ ...styles.count, color: card.color }}>{card.count}</div>
              <div style={styles.label}>{card.label}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto' },
  title: { color: '#2c3e50', marginBottom: '2rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' },
  card: { display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'white', padding: '1.5rem', borderRadius: '8px', textDecoration: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardIcon: { fontSize: '2.5rem' },
  count: { fontSize: '2rem', fontWeight: 'bold' },
  label: { color: '#7f8c8d', fontSize: '0.95rem' },
};