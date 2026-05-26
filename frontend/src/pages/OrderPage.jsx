import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMyOrders, payOrder } from '../services/api';

const OrderPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchMyOrders();
        const found = data.find((o) => o._id === id);
        setOrder(found);
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handlePay = async () => {
    setPaying(true);
    try {
      const res = await payOrder(id);
      setOrder(res.data);
    } catch {
      alert('Payment failed');
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <p style={styles.center}>Loading order...</p>;
  if (!order) return <p style={styles.center}>Order not found.</p>;

  return (
    <div style={styles.container}>
      <h2>Order #{order._id}</h2>
      <p style={styles.status}>
        Status: {order.isPaid ? '✅ Paid' : '⏳ Pending Payment'} |{' '}
        {order.isDelivered ? '📦 Delivered' : '🚚 Not Delivered'}
      </p>
      <div style={styles.items}>
        {order.items.map((item, i) => (
          <div key={i} style={styles.item}>
            <img src={item.image} alt={item.name} style={styles.img} />
            <p>{item.name}</p>
            <p>${item.price} × {item.qty}</p>
          </div>
        ))}
      </div>
      <h3>Total: ${order.totalPrice.toFixed(2)}</h3>
      <p>Ship to: {order.shippingAddress.address}, {order.shippingAddress.city}</p>
      {!order.isPaid && (
        <button onClick={handlePay} style={styles.btn} disabled={paying}>
          {paying ? 'Processing...' : 'Pay Now'}
        </button>
      )}
    </div>
  );
};

const styles = {
  container: { padding:'2rem', maxWidth:'700px', margin:'0 auto' },
  status: { color:'#718096', margin:'0.5rem 0 1.5rem' },
  items: { borderTop:'1px solid #e2e8f0', marginBottom:'1rem' },
  item: { display:'flex', alignItems:'center', gap:'1rem', padding:'0.75rem 0',
          borderBottom:'1px solid #e2e8f0' },
  img: { width:'60px', height:'60px', objectFit:'cover', borderRadius:'4px' },
  btn: { marginTop:'1rem', padding:'0.75rem 2rem', background:'#48bb78',
         color:'white', border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'1rem' },
  center: { textAlign:'center', marginTop:'3rem' },
};

export default OrderPage;