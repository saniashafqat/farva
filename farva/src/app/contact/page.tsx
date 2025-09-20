'use client';
import React from 'react';

const ContactPage = () => {
  const style = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '50px 20px',
    textAlign: 'center',
  };

  return (
    <main style={style}>
      <h1>Contact Us</h1>
      <p>Phone: 0316-3949678</p>
      <p>Email: saniashafqat49@gmail.com</p>
      <p>Address:  Health Avenue, Lahore</p>
    </main>
  );
};

export default ContactPage;
