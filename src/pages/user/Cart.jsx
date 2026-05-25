// import { useCart } from '../../context/CartContext';
// import { Link } from 'react-router-dom';
// import toast from 'react-hot-toast';

// export default function Cart() {
//   const { cart, updateQuantity, removeFromCart } = useCart();

//   if (!cart || cart.items.length === 0) {
//     return (
//       <div style={styles.empty}>
//         <h2>🛒 Votre panier est vide</h2>
//         <Link to="/catalogue" style={styles.link}>Continuer les achats</Link>
//       </div>
//     );
//   }

//   const handleRemove = async (productId) => {
//     try {
//       await removeFromCart(productId);
//       toast.success('Article retiré');
//     } catch {
//       toast.error('Erreur');
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h1 style={styles.title}>Mon Panier</h1>

//       <div style={styles.layout}>
//         <div style={styles.items}>
//           {cart.items.map(item => (
//             <div key={item.productId} style={styles.item}>
//               <img
//                 src={item.imageUrl || 'https://via.placeholder.com/80x80'}
//                 alt={item.productName}
//                 style={styles.img}
//               />
//               <div style={styles.itemInfo}>
//                 <h3 style={styles.itemName}>{item.productName}</h3>
//                 <p style={styles.itemPrice}>{item.price.toFixed(2)} DT</p>
//               </div>
//               <div style={styles.qtyControl}>
//                 <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}
//                   style={styles.qtyBtn}>-</button>
//                 <span>{item.quantity}</span>
//                 <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}
//                   style={styles.qtyBtn}>+</button>
//               </div>
//               <span style={styles.subtotal}>
//                 {(item.price * item.quantity).toFixed(2)} DT
//               </span>
//               <button onClick={() => handleRemove(item.productId)} style={styles.removeBtn}>✕</button>
//             </div>
//           ))}
//         </div>

//         <div style={styles.summary}>
//           <h2 style={styles.summaryTitle}>Résumé</h2>
//           <div style={styles.summaryRow}>
//             <span>Sous-total</span>
//             <span>{cart.total?.toFixed(2)} DT</span>
//           </div>
//           <div style={styles.summaryRow}>
//             <span>Livraison</span>
//             <span style={{ color: '#27ae60' }}>Gratuite</span>
//           </div>
//           <div style={{ ...styles.summaryRow, fontWeight: 'bold', fontSize: '1.1rem', borderTop: '1px solid #eee', paddingTop: '1rem', marginTop: '0.5rem' }}>
//             <span>Total</span>
//             <span style={{ color: '#e67e22' }}>{cart.total?.toFixed(2)} DT</span>
//           </div>
//           <Link to="/checkout" style={styles.checkoutBtn}>
//             Passer la commande →
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: { padding: '2rem', maxWidth: '1100px', margin: '0 auto' },
//   title: { color: '#2c3e50', marginBottom: '2rem' },
//   empty: { textAlign: 'center', padding: '5rem', color: '#555' },
//   link: { color: '#e67e22', textDecoration: 'none', fontWeight: 'bold' },
//   layout: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' },
//   items: { display: 'flex', flexDirection: 'column', gap: '1rem' },
//   item: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
//   img: { width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px' },
//   itemInfo: { flex: 1 },
//   itemName: { margin: 0, color: '#2c3e50', fontSize: '0.95rem' },
//   itemPrice: { color: '#7f8c8d', margin: '4px 0 0' },
//   qtyControl: { display: 'flex', alignItems: 'center', gap: '0.8rem', border: '1px solid #ddd', borderRadius: '6px', padding: '4px 8px' },
//   qtyBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem' },
//   subtotal: { minWidth: '80px', textAlign: 'right', fontWeight: 'bold', color: '#2c3e50' },
//   removeBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#e74c3c', fontSize: '1.1rem' },
//   summary: { background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
//   summaryTitle: { color: '#2c3e50', marginTop: 0 },
//   summaryRow: { display: 'flex', justifyContent: 'space-between', margin: '0.8rem 0', color: '#555' },
//   checkoutBtn: { display: 'block', textAlign: 'center', background: '#e67e22', color: 'white', padding: '1rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', marginTop: '1.5rem' },
// };
import React, { useEffect, useState } from 'react';

const Cart = () => {
    const [cart, setCart] = useState(null);   // Important : commence par null
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/cart', {
                credentials: 'include', // si tu utilises session
            });

            if (!response.ok) throw new Error('Erreur lors du chargement du panier');

            const data = await response.json();
            setCart(data);
        } catch (err) {
            setError(err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Fonction pour supprimer un item (exemple)
    const removeFromCart = async (itemId) => {
        // Appel API ...
        fetchCart(); // Rafraîchir après suppression
    };

    if (loading) return <p>Chargement du panier...</p>;
    if (error) return <p>Erreur : {error}</p>;
    if (!cart || !cart.items) {
        return <p>Votre panier est vide.</p>;
    }

    return (
        <div>
            <h2>Mon Panier</h2>
            
            {cart.items.length === 0 ? (
                <p>Votre panier est vide.</p>
            ) : (
                <>
                    <ul>
                        {cart.items.map((item) => (
                            <li key={item.id}>
                                <strong>{item.product?.name}</strong> - 
                                {item.product?.price} DT × {item.quantity}
                                <button onClick={() => removeFromCart(item.id)}>
                                    Supprimer
                                </button>
                            </li>
                        ))}
                    </ul>

                    <h3>Total : {cart.totalAmount || 
                        cart.items.reduce((sum, item) => 
                            sum + (item.product?.price || 0) * item.quantity, 0
                        )} DT
                    </h3>
                </>
            )}
        </div>
    );
};

export default Cart;