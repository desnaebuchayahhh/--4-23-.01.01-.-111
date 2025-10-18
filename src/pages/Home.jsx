import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { colors } = useTheme();

  return (
    <div style={{ 
      width: '100%',
      color: colors.text
    }}>
      <section style={{
        width: '100%',
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 2rem',
        backgroundColor: colors.background,
        borderBottom: `1px solid ${colors.border}`
      }}>
        <div style={{ maxWidth: '800px', width: '100%' }}>
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 900, 
            textTransform: 'uppercase', 
            letterSpacing: '4px', 
            marginBottom: '1.5rem',
            lineHeight: 1.2
          }}>
            ДОБРО ПОЖАЛОВАТЬ В ДЕСНАШОП!
          </h1>
          <p style={{ 
            fontSize: '1.3rem', 
            marginBottom: '3rem', 
            opacity: 0.8,
            fontWeight: 300,
            letterSpacing: '1px'
          }}>
            Откройте для себя одежду уже сегодня.
          </p>
          <button 
            style={{
              backgroundColor: colors.primary,
              color: colors.background,
              border: `2px solid ${colors.primary}`,
              padding: '1.2rem 3rem',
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
            onClick={() => window.location.href = '/catalog'}
          >
            СМОТРЕТЬ КАТАЛОГ
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;