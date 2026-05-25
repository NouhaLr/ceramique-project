import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function SignUp() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '', confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    if (form.password.length < 6) {
      toast.error('Le mot de passe doit avoir au moins 6 caractères');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      });

      console.log('Réponse inscription :', data); // ← voir dans F12

      login(data);
      toast.success('Compte créé avec succès !');
      navigate('/');

    } catch (error) {
      console.error('Erreur inscription :', error); // ← voir dans F12

      const message = error.response?.data?.message
                   || error.response?.data
                   || error.message
                   || 'Erreur lors de l\'inscription';

      toast.error(message);
    } finally {
      setLoading(false);
    }
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏺 Créer un compte</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.row}>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Prénom</label>
              <input name="firstName" value={form.firstName} onChange={handleChange}
                style={styles.input} required placeholder="Votre prénom" />
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Nom</label>
              <input name="lastName" value={form.lastName} onChange={handleChange}
                style={styles.input} required placeholder="Votre nom" />
            </div>
          </div>
          <label style={styles.label}>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange}
            style={styles.input} required placeholder="votre@email.com" />
          <label style={styles.label}>Mot de passe</label>
          <input name="password" type="password" value={form.password} onChange={handleChange}
            style={styles.input} required placeholder="Au moins 6 caractères" />
          <label style={styles.label}>Confirmer le mot de passe</label>
          <input name="confirmPassword" type="password" value={form.confirmPassword}
            onChange={handleChange} style={styles.input} required placeholder="Répétez le mot de passe" />
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Création...' : 'Créer mon compte'}
          </button>
        </form>
        <p style={styles.footer}>
          Déjà un compte ? <Link to="/signin" style={styles.link}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '3rem 1rem', background: '#f5f5f5', minHeight: '80vh' },
  card: { background: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '480px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  title: { textAlign: 'center', color: '#2c3e50', marginBottom: '1.5rem' },
  row: { display: 'flex', gap: '1rem' },
  label: { display: 'block', marginBottom: '4px', color: '#555', fontSize: '0.9rem' },
  input: { width: '100%', padding: '0.7rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '0.8rem', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1rem', cursor: 'pointer' },
  footer: { textAlign: 'center', marginTop: '1rem', color: '#666' },
  link: { color: '#e67e22', textDecoration: 'none', fontWeight: 'bold' },
};