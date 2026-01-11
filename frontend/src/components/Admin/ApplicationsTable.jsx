import React, {useState} from 'react';
import adminService from '../../services/adminService';

export default function ApplicationsTable({applications = [], onAction}){
  const [loadingIds, setLoadingIds] = useState({});

  const action = async (id, status) =>{
    setLoadingIds(s=>({...s,[id]:true}));
    try{
      await adminService.updateApplicationStatus(id, status);
      if(onAction) onAction();
    }catch(e){
      console.error(e);
      alert('Failed to update status');
    }finally{
      setLoadingIds(s=>({...s,[id]:false}));
    }
  };

  if(applications.length===0) return <div>No recent applications.</div>;

  return (
    <div style={{display:'flex',flexDirection:'column',gap:8}}>
      {applications.map(a=> (
        <div key={a.id||a._id} style={{border:'1px solid #eee',padding:8,borderRadius:6}}>
          <div style={{fontWeight:600}}>{a.name} <span style={{fontWeight:400,fontSize:12,color:'#666'}}>({a.hostelName || a.hostel})</span></div>
          <div style={{fontSize:13,color:'#333'}}>{a.email || a.contact}</div>
          <div style={{marginTop:8,display:'flex',gap:8}}>
            <button disabled={loadingIds[a.id]} onClick={()=>action(a.id,'approved')}>Approve</button>
            <button disabled={loadingIds[a.id]} onClick={()=>action(a.id,'rejected')}>Reject</button>
            <span style={{marginLeft:'auto',fontSize:12,color:'#666'}}>{a.status || 'pending'}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
