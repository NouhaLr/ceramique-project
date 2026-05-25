import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem' }}>Chargement...</div>;
  if (!user) return <Navigate to="/signin" />;
  if (adminOnly && !isAdmin()) return <Navigate to="/" />;

  return children;
}