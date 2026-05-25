import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success(`Bienvenue ${data.firstName} !`);
      if (data.roles.includes('ROLE_ADMIN')) navigate('/admin');
      else navigate('/');
    } catch (e) {
      toast.error('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏺 Se connecter</h2>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange}
            style={styles.input} required placeholder="votre@email.com" />
          <label style={styles.label}>Mot de passe</label>
          <input name="password" type="password" value={form.password} onChange={handleChange}
            style={styles.input} required placeholder="Votre mot de passe" />
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
        <p style={styles.footer}>
          Pas encore de compte ? <Link to="/signup" style={styles.link}>S'inscrire</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '3rem 1rem', background: '#f5f5f5', minHeight: '80vh' },
  card: { background: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  title: { textAlign: 'center', color: '#2c3e50', marginBottom: '1.5rem' },
  label: { display: 'block', marginBottom: '4px', color: '#555', fontSize: '0.9rem' },
  input: { width: '100%', padding: '0.7rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '0.8rem', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1rem', cursor: 'pointer' },
  footer: { textAlign: 'center', marginTop: '1rem', color: '#666' },
  link: { color: '#e67e22', textDecoration: 'none', fontWeight: 'bold' },
};