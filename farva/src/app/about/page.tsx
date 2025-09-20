'use client';
import React from 'react';

const AboutPage = () => {
  const style = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '50px 20px',
    textAlign: 'center',
  };

  return (
    <main style={style}>
      <h1>About Our Hospital</h1>
      <p>
        Our hospital is committed to delivering high-quality healthcare services to patients of all ages.
        With over 100+ qualified doctors, advanced technology, and dedicated nursing staff, we ensure patient care comes first.
      </p>
      <p>
        We specialize in cardiology, pediatrics, surgery, and emergency care. Our mission is to make healthcare accessible,
        affordable, and reliable for every member of the community.
      </p>
    </main>
  );
};

export default AboutPage;
