import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import ProductCard from '../../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/products/public').then(r => setProducts(r.data.slice(0, 8)));
    api.get('/categories/public').then(r => setCategories(r.data));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div>
          <h1 style={styles.heroTitle}>L'Art de la Céramique Artisanale</h1>
          <p style={styles.heroSub}>Découvrez notre collection unique de pièces faites à la main</p>
          <Link to="/catalogue" style={styles.heroBtn}>Explorer le catalogue</Link>
        </div>
      </section>

      {/* Catégories */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Nos Catégories</h2>
        <div style={styles.catGrid}>
          {categories.map(cat => (
            <Link key={cat.id} to={`/catalogue?category=${cat.id}`} style={styles.catCard}>
              <img src={cat.imageUrl || 'https://via.placeholder.com/200x150?text=' + cat.name}
                alt={cat.name} style={styles.catImg} />
              <p style={styles.catName}>{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Produits récents */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Nouveautés</h2>
        <div style={styles.grid}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/catalogue" style={styles.heroBtn}>Voir tous les produits</Link>
        </div>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #2c3e50, #34495e)',
    color: 'white', padding: '5rem 2rem', textAlign: 'center',
  },
  heroTitle: { fontSize: '2.5rem', margin: 0 },
  heroSub: { fontSize: '1.2rem', color: '#bdc3c7', margin: '1rem 0 2rem' },
  heroBtn: {
    background: '#e67e22', color: 'white', padding: '0.8rem 2rem',
    borderRadius: '6px', textDecoration: 'none', fontSize: '1rem', fontWeight: 'bold',
  },
  section: { padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { textAlign: 'center', color: '#2c3e50', marginBottom: '2rem', fontSize: '1.8rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' },
  catGrid: { display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' },
  catCard: { textDecoration: 'none', minWidth: '160px', textAlign: 'center' },
  catImg: { width: '160px', height: '120px', objectFit: 'cover', borderRadius: '8px' },
  catName: { color: '#2c3e50', fontWeight: 'bold', marginTop: '0.5rem' },
};