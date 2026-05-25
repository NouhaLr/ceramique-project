import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import ProductCard from '../../components/ProductCard';

export default function Catalogue() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    api.get('/categories/public').then(r => setCategories(r.data));
    const cat = searchParams.get('category');
    if (cat) setSelectedCat(cat);
  }, []);

  useEffect(() => {
    if (search) {
      api.get(`/products/public/search?name=${search}`).then(r => setProducts(r.data));
    } else if (selectedCat) {
      api.get(`/products/public/category/${selectedCat}`).then(r => setProducts(r.data));
    } else {
      api.get('/products/public').then(r => setProducts(r.data));
    }
  }, [search, selectedCat]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Notre Catalogue</h1>

      {/* Filtres */}
      <div style={styles.filters}>
        <input
          placeholder="Rechercher un produit..."
          value={search}
          onChange={e => { setSearch(e.target.value); setSelectedCat(''); }}
          style={styles.searchInput}
        />
        <div style={styles.cats}>
          <button
            style={selectedCat === '' ? styles.catBtnActive : styles.catBtn}
            onClick={() => { setSelectedCat(''); setSearch(''); }}
          >
            Tous
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              style={selectedCat === cat.id ? styles.catBtnActive : styles.catBtn}
              onClick={() => { setSelectedCat(cat.id); setSearch(''); }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grille produits */}
      <div style={styles.grid}>
        {products.length === 0
          ? <p style={{ textAlign: 'center', gridColumn: '1/-1', color: '#7f8c8d' }}>
              Aucun produit trouvé
            </p>
          : products.map(p => <ProductCard key={p.id} product={p} />)
        }
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto' },
  title: { color: '#2c3e50', marginBottom: '1.5rem' },
  filters: { marginBottom: '2rem' },
  searchInput: {
    width: '100%', padding: '0.8rem', fontSize: '1rem',
    border: '1px solid #ddd', borderRadius: '8px', marginBottom: '1rem', boxSizing: 'border-box',
  },
  cats: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap' },
  catBtn: {
    padding: '0.4rem 1rem', border: '1px solid #ddd', borderRadius: '20px',
    cursor: 'pointer', background: 'white', color: '#555',
  },
  catBtnActive: {
    padding: '0.4rem 1rem', border: '1px solid #e67e22', borderRadius: '20px',
    cursor: 'pointer', background: '#e67e22', color: 'white',
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' },
};