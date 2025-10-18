import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { colors } = useTheme();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div 
      style={{
        backgroundColor: colors.card,
        border: `1px solid ${colors.border}`,
        color: colors.text,
        borderRadius: '8px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <img 
        src={product.image} 
        alt={product.name}
        style={{
          width: '100%',
          height: '250px',
          objectFit: 'cover',
          borderBottom: `1px solid ${colors.border}`
        }}
      />
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ 
          fontSize: '1.1rem', 
          fontWeight: 600, 
          marginBottom: '0.5rem', 
          textTransform: 'uppercase', 
          letterSpacing: '0.5px' 
        }}>
          {product.name}
        </h3>
        <p style={{ 
          fontSize: '1.3rem', 
          fontWeight: 700, 
          marginBottom: '1rem' 
        }}>
          ${product.price}
        </p>
        <button 
          onClick={handleAddToCart}
          style={{
            backgroundColor: colors.primary,
            color: colors.background,
            border: `2px solid ${colors.primary}`,
            width: '100%',
            padding: '0.8rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontSize: '0.9rem'
          }}
          onMouseEnter={(e) => {
            e.target.style.opacity = '0.8';
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          В КОРЗИНУ
        </button>
      </div>
    </div>
  );
};

export default ProductCard;