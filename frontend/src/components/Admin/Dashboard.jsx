import React, {useEffect, useState} from 'react';
import adminService from '../../services/adminService';
import StatCard from './StatCard';
import HostelTable from './HostelTable';
import ApplicationsTable from './ApplicationsTable';

export default function AdminDashboard(){
  const [hostels,setHostels]=useState([]);
  const [applications,setApplications]=useState([]);
  const [reports,setReports]=useState(null);
  const [loading,setLoading]=useState(true);

  const load = async () =>{
    setLoading(true);
    try{
      const [hRes,aRes,rRes] = await Promise.all([
        adminService.getHostels(),
        adminService.getApplications(),
        adminService.getReports().catch(()=>({data:null}))
      ]);
      setHostels(hRes?.data || []);
      setApplications(aRes?.data || []);
      setReports(rRes?.data || null);
    }catch(e){
      console.error(e);
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{ load(); },[]);

  const stats = {
    totalHostels: hostels.length,
    totalApplications: applications.length,
    approvedApplications: applications.filter(a=>a.status==='approved').length,
    pendingApplications: applications.filter(a=>a.status==='pending' || !a.status).length,
    revenue: reports?.revenue ?? 0,
    expenses: reports?.expenses ?? 0,
    occupancy: reports?.occupancy ?? (()=>{
      const cap = hostels.reduce((s,h)=>s + (h.capacity||0),0);
      const occ = hostels.reduce((s,h)=>s + (h.occupied||0),0);
      return cap>0? Math.round((occ / cap) * 100):0;
    })()
  };

  return (
    <div style={{padding:20}}>
      <h2>Admin Dashboard</h2>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12,marginTop:12}}>
        <StatCard title="Hostels" value={stats.totalHostels} />
        <StatCard title="Applications" value={stats.totalApplications} />
        <StatCard title="Approved" value={stats.approvedApplications} />
        <StatCard title="Pending" value={stats.pendingApplications} />
        <StatCard title="Revenue" value={`$${stats.revenue}`} />
        <StatCard title="Expenses" value={`$${stats.expenses}`} />
        <StatCard title="Occupancy" value={`${stats.occupancy}%`} />
      </div>

      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16,marginTop:20}}>
        <div style={{background:'#fff',padding:12,borderRadius:6,boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
          <h3 style={{marginTop:0}}>Hostels</h3>
          <HostelTable hostels={hostels} loading={loading} />
        </div>

        <div style={{background:'#fff',padding:12,borderRadius:6,boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
          <h3 style={{marginTop:0}}>Recent Applications</h3>
          <ApplicationsTable applications={applications.slice(0,8)} onAction={load} />
        </div>
      </div>
    </div>
  );
}
