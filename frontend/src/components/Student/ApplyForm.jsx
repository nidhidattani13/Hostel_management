import React, {useState, useEffect} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import studentService from '../../services/studentService';

export default function ApplyForm(){
  const {hostelId} = useParams();
  const nav = useNavigate();
  const [hostel,setHostel]=useState(null);
  const [form,setForm]=useState({name:'',email:'',phone:''});
  const [error,setError]=useState('');

  useEffect(()=>{
    (async ()=>{
      try{const res = await studentService.getHostel(hostelId); setHostel(res.data);}catch(e){console.error(e)}
    })();
  },[hostelId]);

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await studentService.apply(hostelId, form);
      nav(`/status/${res.data.id}`);
    }catch(err){
      setError(err?.response?.data?.message || 'Submit failed');
    }
  };

  return (
    <div style={{padding:20,maxWidth:640,margin:'0 auto'}}>
      <h2>Apply for {hostel?.name || 'Hostel'}</h2>
      <form onSubmit={submit}>
        <div style={{marginBottom:8}}>
          <label>Name</label>
          <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Email</label>
          <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Phone</label>
          <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={{width:'100%'}} />
        </div>
        {error && <div style={{color:'red'}}>{error}</div>}
        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}
