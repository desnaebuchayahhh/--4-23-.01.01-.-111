import React from 'react';
import ProductCard from '../components/ProductCard';
import { useTheme } from '../context/ThemeContext';
import { products } from '../data/products';

const Catalog = () => {
  const { colors } = useTheme();

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      padding: '2rem',
      backgroundColor: colors.background,
      color: colors.text
    }}>
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '3rem', 
        padding: '2rem 0',
        borderBottom: `1px solid ${colors.border}`
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 900, 
          textTransform: 'uppercase', 
          letterSpacing: '3px', 
          marginBottom: '1rem' 
        }}>
          КАТАЛОГ ТОВАРОВ
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          opacity: 0.8,
          letterSpacing: '1px'
        }}>
          Одежда для избранных
        </p>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Catalog;