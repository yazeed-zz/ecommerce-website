import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🛍️ E-Shop</Link>
      <div style={styles.links}>
        <Link to="/cart" style={styles.link}>
          🛒 Cart ({cartItems.length})
        </Link>
        {user ? (
          <>
            <span style={styles.name}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={styles.link}>Login</Link>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center',
         padding:'1rem 2rem', background:'#1a1a2e', color:'white' },
  brand: { color:'white', textDecoration:'none', fontSize:'1.4rem', fontWeight:'bold' },
  links: { display:'flex', alignItems:'center', gap:'1.5rem' },
  link: { color:'white', textDecoration:'none' },
  name: { color:'#a0aec0' },
  btn: { background:'#e53e3e', color:'white', border:'none',
         padding:'0.4rem 1rem', borderRadius:'4px', cursor:'pointer' },
};

export default Navbar;