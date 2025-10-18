import React from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const CartItem = ({ item }) => {
  const { removeFromCart } = useCart();
  const { colors } = useTheme();

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 0',
      borderBottom: `1px solid ${colors.border}`,
      color: colors.text
    }}>
      <div style={{ flex: 1 }}>
        <h4 style={{ 
          fontSize: '1.1rem', 
          fontWeight: 600, 
          marginBottom: '0.5rem', 
          textTransform: 'uppercase', 
          letterSpacing: '0.5px',
          margin: 0
        }}>
          {item.name}
        </h4>
        <p style={{ 
          fontSize: '1rem', 
          opacity: 0.8,
          margin: 0
        }}>
          ${item.price} × {item.quantity} = <strong>${(item.price * item.quantity).toFixed(2)}</strong>
        </p>
      </div>
      <button 
        onClick={() => removeFromCart(item.id)}
        style={{
          backgroundColor: colors.primary,
          color: colors.background,
          border: `2px solid ${colors.primary}`,
          padding: '0.6rem 1.2rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          fontSize: '0.8rem'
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
        УДАЛИТЬ
      </button>
    </div>
  );
};

export default CartItem;