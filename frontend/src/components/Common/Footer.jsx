import React from 'react';

export default function Footer(){
  return (
    <footer style={{padding:20,marginTop:40,borderTop:'1px solid #eee',textAlign:'center'}}>
      © {new Date().getFullYear()} Hostel Discovery
    </footer>
  );
}
