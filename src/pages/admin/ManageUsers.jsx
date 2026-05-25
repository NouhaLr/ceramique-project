import { useEffect, useState } from 'react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => api.get('/admin/users').then(r => setUsers(r.data));
  useEffect(() => { fetchUsers(); }, []);

  const handleToggleStatus = async (id) => {
    await api.put(`/admin/users/${id}/toggle-status`);
    toast.success('Statut mis à jour');
    fetchUsers();
  };

  const handleToggleAdmin = async (user) => {
    const newRoles = user.roles.includes('ROLE_ADMIN')
      ? ['ROLE_USER']
      : ['ROLE_ADMIN', 'ROLE_USER'];
    await api.put(`/admin/users/${user.id}/roles`, newRoles);
    toast.success('Rôle mis à jour');
    fetchUsers();
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    await api.delete(`/admin/users/${id}`);
    toast.success('Utilisateur supprimé');
    fetchUsers();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Gestion des Utilisateurs</h1>

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th style={styles.th}>Nom</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Rôle</th>
            <th style={styles.th}>Statut</th>
            <th style={styles.th}>Membre depuis</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} style={styles.tr}>
              <td style={styles.td}>{user.firstName} {user.lastName}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>
                {user.roles?.map(r => (
                  <span key={r} style={{ ...styles.badge, background: r === 'ROLE_ADMIN' ? '#9b59b6' : '#3498db' }}>
                    {r === 'ROLE_ADMIN' ? 'Admin' : 'User'}
                  </span>
                ))}
              </td>
              <td style={styles.td}>
                <span style={{ color: user.enabled ? '#27ae60' : '#e74c3c' }}>
                  {user.enabled ? 'Actif' : 'Désactivé'}
                </span>
              </td>
              <td style={styles.td}>
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : '-'}
              </td>
              <td style={styles.td}>
                <button onClick={() => handleToggleAdmin(user)} style={styles.roleBtn}>
                  {user.roles?.includes('ROLE_ADMIN') ? 'Rétrograder' : 'Promouvoir'}
                </button>
                <button onClick={() => handleToggleStatus(user.id)} style={styles.statusBtn}>
                  {user.enabled ? 'Désactiver' : 'Activer'}
                </button>
                <button onClick={() => handleDelete(user.id)} style={styles.deleteBtn}>✕</button>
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
  title: { color: '#2c3e50', marginBottom: '2rem' },
  table: { width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  thead: { background: '#2c3e50', color: 'white' },
  th: { padding: '1rem', textAlign: 'left', fontSize: '0.9rem' },
  tr: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '0.8rem 1rem', color: '#555', fontSize: '0.9rem' },
  badge: { color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem', marginRight: '4px' },
  roleBtn: { background: '#9b59b6', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '6px', fontSize: '0.8rem' },
  statusBtn: { background: '#f39c12', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '6px', fontSize: '0.8rem' },
  deleteBtn: { background: '#e74c3c', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' },
};