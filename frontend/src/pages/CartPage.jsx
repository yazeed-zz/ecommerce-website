import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  const handleOrder = async () => {
    if (!user) return navigate('/login');
    try {
      const { data } = await createOrder({
        items: cartItems.map((item) => ({
          product: item._id,
          name: item.name,
          qty: item.qty,
          price: item.price,
          image: item.image,
        })),
        shippingAddress: { address, city },
        totalPrice,
      });
      clearCart();
      navigate(`/order/${data._id}`);
    } catch (err) {
      alert('Failed to place order');
    }
  };

  if (cartItems.length === 0) return (
    <p style={{ textAlign:'center', marginTop:'3rem' }}>
      Your cart is empty. <a href="/">Shop now</a>
    </p>
  );

  return (
    <div style={styles.container}>
      <h2>Shopping Cart</h2>
      {cartItems.map((item) => (
        <div key={item._id} style={styles.item}>
          <img src={item.image} alt={item.name} style={styles.img} />
          <div>
            <p>{item.name}</p>
            <p>${item.price} × {item.qty} = <strong>${item.price * item.qty}</strong></p>
          </div>
          <button onClick={() => removeFromCart(item._id)} style={styles.remove}>✕</button>
        </div>
      ))}
      <div style={styles.summary}>
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <input placeholder="Address" style={styles.input}
          value={address} onChange={(e) => setAddress(e.target.value)} />
        <input placeholder="City" style={styles.input}
          value={city} onChange={(e) => setCity(e.target.value)} />
        <button onClick={handleOrder} style={styles.btn}>Place Order</button>
      </div>
    </div>
  );
};

const styles = {
  container: { padding:'2rem', maxWidth:'700px', margin:'0 auto' },
  item: { display:'flex', alignItems:'center', gap:'1rem',
          borderBottom:'1px solid #e2e8f0', padding:'1rem 0' },
  img: { width:'70px', height:'70px', objectFit:'cover', borderRadius:'4px' },
  remove: { marginLeft:'auto', background:'none', border:'none',
            fontSize:'1.2rem', cursor:'pointer', color:'#e53e3e' },
  summary: { marginTop:'2rem' },
  input: { display:'block', width:'100%', padding:'0.6rem', margin:'0.5rem 0',
           border:'1px solid #e2e8f0', borderRadius:'4px', boxSizing:'border-box' },
  btn: { width:'100%', padding:'0.75rem', background:'#48bb78', color:'white',
         border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'1rem', marginTop:'1rem' },
};

export default CartPage;