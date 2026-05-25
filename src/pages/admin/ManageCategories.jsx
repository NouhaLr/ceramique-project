import { useEffect, useState } from 'react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const emptyForm = { name: '', description: '', imageUrl: '' };

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchCategories = () => api.get('/categories/public').then(r => setCategories(r.data));

  useEffect(() => { fetchCategories(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/admin/categories/${editId}`, form);
        toast.success('Catégorie mise à jour');
      } else {
        await api.post('/admin/categories', form);
        toast.success('Catégorie créée');
      }
      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      fetchCategories();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur');
    }
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name, description: cat.description || '', imageUrl: cat.imageUrl || '' });
    setEditId(cat.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette catégorie ?')) return;
    await api.delete(`/admin/categories/${id}`);
    toast.success('Supprimée');
    fetchCategories();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Gestion des Catégories</h1>
        <button style={styles.addBtn} onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(true); }}>
          + Nouvelle catégorie
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.formTitle}>{editId ? 'Modifier' : 'Nouvelle'} catégorie</h2>
          <label style={styles.label}>Nom *</label>
          <input name="name" value={form.name} onChange={handleChange} style={styles.input} required />
          <label style={styles.label}>Description</label>
          <input name="description" value={form.description} onChange={handleChange} style={styles.input} />
          <label style={styles.label}>URL image</label>
          <input name="imageUrl" value={form.imageUrl} onChange={handleChange} style={styles.input} placeholder="https://..." />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" style={styles.submitBtn}>
              {editId ? 'Mettre à jour' : 'Créer'}
            </button>
            <button type="button" style={styles.cancelBtn} onClick={() => setShowForm(false)}>Annuler</button>
          </div>
        </form>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th style={styles.th}>Nom</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(cat => (
            <tr key={cat.id} style={styles.tr}>
              <td style={styles.td}>{cat.name}</td>
              <td style={styles.td}>{cat.description || '-'}</td>
              <td style={styles.td}>
                <button onClick={() => handleEdit(cat)} style={styles.editBtn}>Modifier</button>
                <button onClick={() => handleDelete(cat.id)} style={styles.deleteBtn}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1000px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
  title: { color: '#2c3e50', margin: 0 },
  addBtn: { background: '#27ae60', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  form: { background: 'white', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  formTitle: { color: '#2c3e50', marginTop: 0 },
  label: { display: 'block', marginBottom: '4px', color: '#555', fontSize: '0.9rem' },
  input: { width: '100%', padding: '0.7rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' },
  submitBtn: { background: '#2c3e50', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', cursor: 'pointer' },
  cancelBtn: { background: '#95a5a6', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  thead: { background: '#2c3e50', color: 'white' },
  th: { padding: '1rem', textAlign: 'left', fontSize: '0.9rem' },
  tr: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '1rem', color: '#555' },
  editBtn: { background: '#3498db', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' },
  deleteBtn: { background: '#e74c3c', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' },
};