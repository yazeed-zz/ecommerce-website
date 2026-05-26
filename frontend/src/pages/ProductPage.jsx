import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchProduct(id);
        setProduct(data);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <p style={styles.center}>Loading...</p>;
  if (!product) return <p style={styles.center}>Product not found.</p>;

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.img} />
      <div style={styles.details}>
        <h1>{product.name}</h1>
        <p style={styles.category}>Category: {product.category} | Brand: {product.brand}</p>
        <p style={styles.description}>{product.description}</p>
        <h2 style={styles.price}>${product.price}</h2>
        <p style={styles.stock}>
          {product.stock > 0 ? `In Stock (${product.stock} left)` : '❌ Out of Stock'}
        </p>
        <button
          style={styles.btn}
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { display:'flex', gap:'2rem', padding:'2rem', maxWidth:'900px', margin:'0 auto' },
  img: { width:'400px', height:'400px', objectFit:'cover', borderRadius:'8px' },
  details: { flex:1 },
  category: { color:'#718096', margin:'0.5rem 0' },
  description: { lineHeight:'1.7', margin:'1rem 0' },
  price: { color:'#2d3748', margin:'1rem 0' },
  stock: { margin:'0.5rem 0', color:'#48bb78' },
  btn: { padding:'0.75rem 2rem', background:'#4299e1', color:'white',
         border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'1rem' },
  center: { textAlign:'center', marginTop:'3rem' },
};

export default ProductPage;