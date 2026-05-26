import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data } = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  if (loading) return <p style={styles.center}>Loading products...</p>;
  if (error) return <p style={styles.center}>{error}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Latest Products</h1>
      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding:'2rem' },
  title: { marginBottom:'1.5rem', fontSize:'1.8rem' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(250px, 1fr))', gap:'1.5rem' },
  center: { textAlign:'center', marginTop:'3rem', fontSize:'1.2rem' },
};

export default HomePage;