import React from 'react';

export default function StatCard({title,value}){
  return (
    <div style={{background:'#fff',padding:12,borderRadius:8,boxShadow:'0 1px 6px rgba(0,0,0,0.05)'}}>
      <div style={{fontSize:12,color:'#666'}}>{title}</div>
      <div style={{fontSize:22,fontWeight:600,marginTop:6}}>{value}</div>
    </div>
  );
}
