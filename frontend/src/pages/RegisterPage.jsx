import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await registerUser({ name, email, password });
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Create Account</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} type="text" placeholder="Full Name"
            value={name} onChange={(e) => setName(e.target.value)} required />
          <input style={styles.input} type="email" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input style={styles.input} type="password" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" style={styles.btn}>Register</button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
};

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh' },
  box: { background:'white', padding:'2rem', borderRadius:'8px',
         boxShadow:'0 2px 12px rgba(0,0,0,0.1)', width:'100%', maxWidth:'400px' },
  input: { display:'block', width:'100%', padding:'0.6rem', margin:'0.75rem 0',
           border:'1px solid #e2e8f0', borderRadius:'4px', boxSizing:'border-box' },
  btn: { width:'100%', padding:'0.75rem', background:'#48bb78', color:'white',
         border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'1rem' },
  error: { color:'red', marginBottom:'0.5rem' },
};

export default RegisterPage;