import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{padding:10,borderBottom:'1px solid #eee'}}>
      <nav style={{display:'flex',gap:12,alignItems:'center'}}>
        <Link to="/">Home</Link>
        <Link to="/admin">Admin</Link>
      </nav>
    </header>
  );
}
