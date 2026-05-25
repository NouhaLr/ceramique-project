import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';

import Home from './pages/public/Home';
import Catalogue from './pages/public/Catalogue';
import ProductDetail from './pages/public/ProductDetail';
import SignIn from './pages/public/SignIn';
import SignUp from './pages/public/SignUp';

import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import MyOrders from './pages/user/MyOrders';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageProducts from './pages/admin/ManageProducts';
import ManageCategories from './pages/admin/ManageCategories';
import ManageUsers from './pages/admin/ManageUsers';
import ManageOrders from './pages/admin/ManageOrders';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Toaster position="top-right" />
          <Navbar />
          <main style={{ minHeight: '80vh' }}>
            <Routes>
              {/* Routes publiques */}
              <Route path="/" element={<Home />} />
              <Route path="/catalogue" element={<Catalogue />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />

              {/* Routes utilisateur connecté */}
              <Route path="/cart" element={
                <PrivateRoute><Cart /></PrivateRoute>
              }/>
              <Route path="/checkout" element={
                <PrivateRoute><Checkout /></PrivateRoute>
              }/>
              <Route path="/my-orders" element={
                <PrivateRoute><MyOrders /></PrivateRoute>
              }/>

              {/* Routes admin */}
              <Route path="/admin" element={
                <PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>
              }/>
              <Route path="/admin/products" element={
                <PrivateRoute adminOnly><ManageProducts /></PrivateRoute>
              }/>
              <Route path="/admin/categories" element={
                <PrivateRoute adminOnly><ManageCategories /></PrivateRoute>
              }/>
              <Route path="/admin/users" element={
                <PrivateRoute adminOnly><ManageUsers /></PrivateRoute>
              }/>
              <Route path="/admin/orders" element={
                <PrivateRoute adminOnly><ManageOrders /></PrivateRoute>
              }/>

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}