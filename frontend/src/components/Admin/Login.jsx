import React, {useState} from 'react';
import adminService from '../../services/adminService';
import {useNavigate} from 'react-router-dom';

export default function AdminLogin(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const nav = useNavigate();

  const submit = async (e) =>{
    e.preventDefault();
    try{
      const res = await adminService.login(email,password);
      localStorage.setItem('token', res.data.token);
      nav('/admin/dashboard');
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{maxWidth:480,margin:'40px auto'}}>
      <h2>Admin Login</h2>
      <form onSubmit={submit}>
        <div style={{marginBottom:8}}>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%'}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%'}} />
        </div>
        {error && <div style={{color:'red'}}>{error}</div>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
