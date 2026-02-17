import React from 'react';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#f9fafb',
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: 700,
        color: '#222',
        letterSpacing: '1px',
        marginBottom: '2.5rem',
        textAlign: 'center',
      }}>
        Mój Tracker Wydatków
      </h1>
      <button
        style={{
          padding: '1rem 2.5rem',
          fontSize: '1.25rem',
          fontWeight: 600,
          color: '#fff',
          background: 'linear-gradient(90deg, #22c55e, #16a34a)',
          border: 'none',
          borderRadius: '0.75rem',
          boxShadow: '0 4px 18px rgba(34,197,94,0.18)',
          cursor: 'pointer',
          transition: 'background 0.2s, transform 0.2s',
        }}
        onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #16a34a, #22c55e)'}
        onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #22c55e, #16a34a)'}
      >
        Dodaj wydatek
      </button>
    </div>
  );
}

export default App;
