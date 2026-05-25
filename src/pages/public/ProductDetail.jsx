import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/public/${id}`).then(r => setProduct(r.data));
  }, [id]);

  if (!product) return <div style={{ textAlign: 'center', padding: '4rem' }}>Chargement...</div>;

  const handleAddToCart = async () => {
    if (!user) { navigate('/signin'); return; }
    try {
      await addToCart(product.id, quantity);
      toast.success('Ajouté au panier !');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        <img
          src={product.imageUrl || 'https://via.placeholder.com/500x400?text=Céramique'}
          alt={product.name}
          style={styles.img}
        />
        <div style={styles.info}>
          <span style={styles.category}>{product.category?.name}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.desc}>{product.description}</p>
          <div style={styles.price}>{product.price.toFixed(2)} DT</div>
          <p style={styles.stock}>
            Stock : <strong style={{ color: product.stock > 5 ? '#27ae60' : '#e74c3c' }}>
              {product.stock > 0 ? `${product.stock} disponibles` : 'Rupture de stock'}
            </strong>
          </p>

          {product.stock > 0 && (
            <div style={styles.actions}>
              <div style={styles.qty}>
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} style={styles.qtyBtn}>-</button>
                <span style={styles.qtyVal}>{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} style={styles.qtyBtn}>+</button>
              </div>
              <button onClick={handleAddToCart} style={styles.addBtn}>
                🛒 Ajouter au panier
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1000px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' },
  img: { width: '100%', borderRadius: '12px', objectFit: 'cover', maxHeight: '450px' },
  info: {},
  category: { background: '#fef3e2', color: '#e67e22', padding: '3px 10px', borderRadius: '12px', fontSize: '0.85rem' },
  name: { color: '#2c3e50', fontSize: '1.8rem', margin: '0.8rem 0' },
  desc: { color: '#555', lineHeight: 1.7, margin: '0 0 1rem' },
  price: { fontSize: '2rem', color: '#e67e22', fontWeight: 'bold', margin: '1rem 0' },
  stock: { color: '#555', margin: '0 0 1.5rem' },
  actions: { display: 'flex', gap: '1rem', alignItems: 'center' },
  qty: { display: 'flex', alignItems: 'center', gap: '0.8rem', border: '1px solid #ddd', borderRadius: '6px', padding: '0.2rem 0.5rem' },
  qtyBtn: { background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.5rem' },
  qtyVal: { minWidth: '30px', textAlign: 'center', fontWeight: 'bold' },
  addBtn: { background: '#e67e22', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' },
};