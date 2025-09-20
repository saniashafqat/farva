'use client';
import React from 'react';

const HomePage = () => {
  const style = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '50px 20px',
    textAlign: 'center',
  };

  return (
    <main style={style}>
      <h1>Welcome to Our Hospital</h1>
      <img src="/hospital.jpg" alt="Hospital Building" style={{ width: '300px', margin: '20px' }} />
      <p>We provide 24/7 emergency and general medical services with expert staff and modern equipment.</p>
    </main>
  );
};

export default HomePage;
