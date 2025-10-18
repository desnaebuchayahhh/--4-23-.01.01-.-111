import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const Dashboard = () => {
  const { colors } = useTheme();
  const { items, getTotalItems } = useCart();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      padding: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
      color: colors.text
    }}>
      <div style={{ width: '100%', maxWidth: '500px', margin: '0 auto' }}>
        {!isLoggedIn ? (
          <>
            <div style={{ 
              textAlign: 'center', 
              marginBottom: '3rem', 
              paddingBottom: '2rem',
              borderBottom: `1px solid ${colors.border}`
            }}>
              <h1 style={{ 
                fontSize: '2.5rem', 
                fontWeight: 900, 
                textTransform: 'uppercase', 
                letterSpacing: '3px', 
                marginBottom: '1rem' 
              }}>
                ЛИЧНЫЙ КАБИНЕТ
              </h1>
              <p style={{ 
                fontSize: '1.1rem', 
                opacity: 0.8,
                letterSpacing: '1px'
              }}>
                Войдите в систему
              </p>
            </div>
            
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
                  Имя пользователя
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{
                    padding: '1rem',
                    fontSize: '1rem',
                    border: `2px solid ${colors.primary}`,
                    backgroundColor: colors.background,
                    color: colors.text,
                    transition: 'all 0.3s ease'
                  }}
                  required
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
                  Пароль
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    padding: '1rem',
                    fontSize: '1rem',
                    border: `2px solid ${colors.primary}`,
                    backgroundColor: colors.background,
                    color: colors.text,
                    transition: 'all 0.3s ease'
                  }}
                  required
                />
              </div>
              
              <button 
                type="submit" 
                style={{
                  backgroundColor: colors.primary,
                  color: colors.background,
                  border: `2px solid ${colors.primary}`,
                  padding: '1.2rem',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  marginTop: '1rem'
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
                ВОЙТИ
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              textAlign: 'center', 
              marginBottom: '3rem', 
              paddingBottom: '2rem',
              borderBottom: `1px solid ${colors.border}`
            }}>
              <h1 style={{ 
                fontSize: '2.5rem', 
                fontWeight: 900, 
                textTransform: 'uppercase', 
                letterSpacing: '3px', 
                marginBottom: '1rem' 
              }}>
                ЛИЧНЫЙ КАБИНЕТ
              </h1>
              <p style={{ 
                fontSize: '1.1rem', 
                opacity: 0.8,
                letterSpacing: '1px'
              }}>
                Добро пожаловать
              </p>
            </div>
            
            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
              Привет, {username}!
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '3rem', marginBottom: '3rem' }}>
              <div style={{ 
                padding: '2rem', 
                textAlign: 'center', 
                border: `1px solid ${colors.border}`,
                backgroundColor: colors.card
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>{getTotalItems()}</div>
                <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8 }}>Товаров в корзине</div>
              </div>
              
              <div style={{ 
                padding: '2rem', 
                textAlign: 'center', 
                border: `1px solid ${colors.border}`,
                backgroundColor: colors.card
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>{items.length}</div>
                <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8 }}>Позиций в корзине</div>
              </div>
              
              <div style={{ 
                padding: '2rem', 
                textAlign: 'center', 
                border: `1px solid ${colors.border}`,
                backgroundColor: colors.card
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>0</div>
                <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8 }}>Заказов</div>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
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
            >
              ВЫЙТИ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;