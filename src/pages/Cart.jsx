import React from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { colors } = useTheme();

  if (items.length === 0) {
    return (
      <div style={{
        width: '100%',
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        backgroundColor: colors.background,
        color: colors.text
      }}>
        <div>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 900, 
            textTransform: 'uppercase', 
            letterSpacing: '3px', 
            marginBottom: '1rem' 
          }}>
            КОРЗИНА ПУСТА
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            marginBottom: '2rem', 
            opacity: 0.8 
          }}>
            Добавьте товары из каталога
          </p>
          <button 
            style={{
              backgroundColor: colors.primary,
              color: colors.background,
              border: `2px solid ${colors.primary}`,
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.opacity = '0.8';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = '1';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => window.location.href = '/catalog'}
          >
            ПЕРЕЙТИ В КАТАЛОГ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      padding: '2rem',
      backgroundColor: colors.background,
      color: colors.text,
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '2rem',
        paddingBottom: '1rem',
        borderBottom: `1px solid ${colors.border}`
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 900, 
          textTransform: 'uppercase', 
          letterSpacing: '3px' 
        }}>
          КОРЗИНА
        </h1>
        <button 
          onClick={clearCart}
          style={{
            backgroundColor: colors.primary,
            color: colors.background,
            border: `2px solid ${colors.primary}`,
            padding: '0.8rem 1.5rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.opacity = '0.8';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          ОЧИСТИТЬ КОРЗИНУ
        </button>
      </div>
      
      <div style={{ marginBottom: '2rem' }}>
        {items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '2rem 0',
        borderTop: `2px solid ${colors.primary}`,
        marginBottom: '2rem'
      }}>
        <h2 style={{ 
          fontSize: '1.8rem', 
          fontWeight: 700, 
          textTransform: 'uppercase', 
          letterSpacing: '2px' 
        }}>
          ИТОГО:
        </h2>
        <h2 style={{ 
          fontSize: '1.8rem', 
          fontWeight: 700, 
          textTransform: 'uppercase', 
          letterSpacing: '2px' 
        }}>
          ${getTotalPrice().toFixed(2)}
        </h2>
      </div>
      
      <button style={{
        backgroundColor: colors.primary,
        color: colors.background,
        border: `2px solid ${colors.primary}`,
        width: '100%',
        padding: '1.2rem',
        fontSize: '1.1rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '2px',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.opacity = '0.8';
        e.target.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }}
      >
        ОФОРМИТЬ ЗАКАЗ
      </button>
    </div>
  );
};

export default Cart;