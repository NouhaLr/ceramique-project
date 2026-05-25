import { useEffect, useState } from 'react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const emptyForm = { name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '', available: true };

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchAll = () => {
    api.get('/admin/products').then(r => setProducts(r.data));
    api.get('/categories/public').then(r => setCategories(r.data));
  };

  useEffect(() => { fetchAll(); }, []);

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
      if (editId) {
        await api.put(`/admin/products/${editId}`, payload);
        toast.success('Produit mis à jour');
      } else {
        await api.post('/admin/products', payload);
        toast.success('Produit créé');
      }
      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      fetchAll();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur');
    }
  };

  const handleEdit = (p) => {
    setForm({
      name: p.name, description: p.description || '',
      price: p.price, stock: p.stock,
      imageUrl: p.imageUrl || '', categoryId: p.category?.id || '',
      available: p.available,
    });
    setEditId(p.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce produit ?')) return;
    await api.delete(`/admin/products/${id}`);
    toast.success('Supprimé');
    fetchAll();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Gestion des Produits</h1>
        <button style={styles.addBtn} onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(true); }}>
          + Nouveau produit
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.formTitle}>{editId ? 'Modifier' : 'Nouveau'} produit</h2>
          <div style={styles.row}>
            <div style={{ flex: 2 }}>
              <label style={styles.label}>Nom *</label>
              <input name="name" value={form.name} onChange={handleChange} style={styles.input} required />
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Catégorie *</label>
              <select name="categoryId" value={form.categoryId} onChange={handleChange} style={styles.input} required>
                <option value="">Sélectionner...</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <label style={styles.label}>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange}
            style={{ ...styles.input, resize: 'vertical' }} rows={3} />
          <div style={styles.row}>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Prix (DT) *</label>
              <input name="price" type="number" min="0" step="0.01" value={form.price}
                onChange={handleChange} style={styles.input} required />
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Stock *</label>
              <input name="stock" type="number" min="0" value={form.stock}
                onChange={handleChange} style={styles.input} required />
            </div>
          </div>
          <label style={styles.label}>URL Image</label>
          <input name="imageUrl" value={form.imageUrl} onChange={handleChange} style={styles.input} />
          <label style={{ ...styles.label, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input name="available" type="checkbox" checked={form.available} onChange={handleChange} />
            Disponible à la vente
          </label>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button type="submit" style={styles.submitBtn}>{editId ? 'Mettre à jour' : 'Créer'}</button>
            <button type="button" style={styles.cancelBtn} onClick={() => setShowForm(false)}>Annuler</button>
          </div>
        </form>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th style={styles.th}>Produit</th>
            <th style={styles.th}>Catégorie</th>
            <th style={styles.th}>Prix</th>
            <th style={styles.th}>Stock</th>
            <th style={styles.th}>Dispo</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={styles.tr}>
              <td style={styles.td}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <img src={p.imageUrl || 'https://via.placeholder.com/40'} alt={p.name}
                    style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                  {p.name}
                </div>
              </td>
              <td style={styles.td}>{p.category?.name}</td>
              <td style={styles.td}>{p.price.toFixed(2)} DT</td>
              <td style={styles.td}>{p.stock}</td>
              <td style={styles.td}>
                <span style={{ color: p.available ? '#27ae60' : '#e74c3c' }}>
                  {p.available ? '✓' : '✗'}
                </span>
              </td>
              <td style={styles.td}>
                <button onClick={() => handleEdit(p)} style={styles.editBtn}>Modifier</button>
                <button onClick={() => handleDelete(p.id)} style={styles.deleteBtn}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
  title: { color: '#2c3e50', margin: 0 },
  addBtn: { background: '#27ae60', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  form: { background: 'white', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  formTitle: { color: '#2c3e50', marginTop: 0 },
  row: { display: 'flex', gap: '1rem' },
  label: { display: 'block', marginBottom: '4px', color: '#555', fontSize: '0.9rem' },
  input: { width: '100%', padding: '0.7rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.9rem' },
  submitBtn: { background: '#2c3e50', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', cursor: 'pointer' },
  cancelBtn: { background: '#95a5a6', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  thead: { background: '#2c3e50', color: 'white' },
  th: { padding: '1rem', textAlign: 'left', fontSize: '0.9rem' },
  tr: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '0.8rem 1rem', color: '#555', fontSize: '0.9rem' },
  editBtn: { background: '#3498db', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' },
  deleteBtn: { background: '#e74c3c', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' },
};