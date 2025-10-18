import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { isDark, toggleTheme, colors } = useTheme();
  const { getTotalItems } = useCart();

  return (
    <header style={{
      width: '100%',
      backgroundColor: colors.primary,
      color: colors.background,
      borderBottom: `2px solid ${colors.secondary}`,
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '70px'
      }}>
        <div>
          <h1 style={{ 
            fontSize: '1.8rem', 
            fontWeight: 700, 
            letterSpacing: '3px', 
            textTransform: 'uppercase',
            margin: 0
          }}>
            ДЕСНАШОП
          </h1>
        </div>
        
        <nav style={{ display: 'flex', gap: 0, alignItems: 'center' }}>
          <NavLink 
            to="/" 
            style={({ isActive }) => ({
              color: colors.background,
              backgroundColor: isActive ? colors.secondary : 'transparent',
              textDecoration: 'none',
              padding: '1rem 1.5rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease'
            })}
          >
            ГЛАВНАЯ
          </NavLink>
          
          <NavLink 
            to="/catalog" 
            style={({ isActive }) => ({
              color: colors.background,
              backgroundColor: isActive ? colors.secondary : 'transparent',
              textDecoration: 'none',
              padding: '1rem 1.5rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease'
            })}
          >
            КАТАЛОГ
          </NavLink>
          
          <NavLink 
            to="/cart" 
            style={({ isActive }) => ({
              color: colors.background,
              backgroundColor: isActive ? colors.secondary : 'transparent',
              textDecoration: 'none',
              padding: '1rem 1.5rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease'
            })}
          >
            КОРЗИНА ({getTotalItems()})
          </NavLink>
          
          <NavLink 
            to="/dashboard" 
            style={({ isActive }) => ({
              color: colors.background,
              backgroundColor: isActive ? colors.secondary : 'transparent',
              textDecoration: 'none',
              padding: '1rem 1.5rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease'
            })}
          >
            КАБИНЕТ
          </NavLink>
        </nav>
        
        <div>
          <button 
            onClick={toggleTheme}
            style={{
              backgroundColor: colors.background,
              color: colors.primary,
              border: `2px solid ${colors.primary}`,
              padding: '0.6rem 1.2rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              transition: 'all 0.3s ease'
            }}
          >
            {isDark ? 'СВЕТЛАЯ' : 'ТЁМНАЯ'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;