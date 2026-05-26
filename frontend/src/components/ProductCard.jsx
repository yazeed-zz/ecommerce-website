import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div style={styles.card}>
      <img
        src={product.image}
        alt={product.name}
        style={styles.img}
        onClick={() => navigate(`/product/${product._id}`)}
      />
      <div style={styles.info}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.category}>{product.category}</p>
        <div style={styles.bottom}>
          <span style={styles.price}>${product.price}</span>
          <button
            style={styles.btn}
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: { border:'1px solid #e2e8f0', borderRadius:'8px', overflow:'hidden',
          boxShadow:'0 2px 8px rgba(0,0,0,0.08)', transition:'transform 0.2s' },
  img: { width:'100%', height:'200px', objectFit:'cover', cursor:'pointer' },
  info: { padding:'1rem' },
  name: { margin:'0 0 0.25rem', fontSize:'1rem' },
  category: { color:'#718096', fontSize:'0.85rem', margin:'0 0 0.75rem' },
  bottom: { display:'flex', justifyContent:'space-between', alignItems:'center' },
  price: { fontWeight:'bold', fontSize:'1.1rem', color:'#2d3748' },
  btn: { background:'#4299e1', color:'white', border:'none',
         padding:'0.4rem 0.8rem', borderRadius:'4px', cursor:'pointer' },
};

export default ProductCard;