import React, {useEffect, useState} from 'react';
import studentService from '../../services/studentService';
import {Link} from 'react-router-dom';

function normalizeHostelList(responseData){
  if (!responseData) return [];
  if (Array.isArray(responseData)) return responseData;
  // common shapes: { hostels: [...] } or { data: [...] } or { items: [...] }
  if (Array.isArray(responseData.hostels)) return responseData.hostels;
  if (Array.isArray(responseData.data)) return responseData.data;
  if (Array.isArray(responseData.items)) return responseData.items;
  // maybe payload is { success: true, payload: [...] }
  if (responseData.payload && Array.isArray(responseData.payload)) return responseData.payload;
  return [];
}

export default function HostelList(){
  const [hostels,setHostels]=useState([]);
  const [city,setCity]=useState('');
  const [maxPrice,setMaxPrice]=useState('');
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');

  const load = async () =>{
    setLoading(true); setError('');
    try{
      const params = {};
      if(city) params.city = city;
      if(maxPrice) params.maxPrice = maxPrice;
      const res = await studentService.getHostels(params);
      const list = normalizeHostelList(res?.data);
      setHostels(list);
    }catch(err){
      console.error(err);
      setError(err?.response?.data?.message || err.message || 'Failed to load hostels');
      setHostels([]);
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{ load(); },[]);

  return (
    <div style={{padding:20}}>
      <h2>Hostels</h2>
      <div style={{marginBottom:12}}>
        <input placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
        <input placeholder="Max price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} style={{marginLeft:8}} />
        <button onClick={load} style={{marginLeft:8}}>Filter</button>
      </div>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      <ul>
        {hostels.length === 0 && !loading && <li>No hostels found.</li>}
        {hostels.map(h=> (
          <li key={h.id || h._id || JSON.stringify(h)} style={{marginBottom:8}}>
            <div><strong>{h.name}</strong> — {h.city} — ${h.price}</div>
            <div><Link to={`/apply/${h.id || h._id}`}>Apply</Link></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
