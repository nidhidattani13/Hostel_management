import React from 'react';

export default function HostelTable({hostels,loading}){
  if(loading) return <div>Loading hostels...</div>;
  if(!hostels || hostels.length===0) return <div>No hostels found.</div>;

  return (
    <table style={{width:'100%',borderCollapse:'collapse'}}>
      <thead>
        <tr style={{textAlign:'left',borderBottom:'1px solid #eee'}}>
          <th style={{padding:8}}>Name</th>
          <th style={{padding:8}}>City</th>
          <th style={{padding:8}}>Price</th>
          <th style={{padding:8}}>Capacity</th>
          <th style={{padding:8}}>Occupied</th>
        </tr>
      </thead>
      <tbody>
        {hostels.map(h=> (
          <tr key={h.id||h._id}>
            <td style={{padding:8}}>{h.name}</td>
            <td style={{padding:8}}>{h.city}</td>
            <td style={{padding:8}}>${h.price}</td>
            <td style={{padding:8}}>{h.capacity||'-'}</td>
            <td style={{padding:8}}>{h.occupied||0}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
