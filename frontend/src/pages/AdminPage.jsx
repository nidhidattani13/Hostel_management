import React from 'react';
import AdminLogin from '../components/Admin/Login';
import AdminDashboard from '../components/Admin/Dashboard';
import {Routes, Route} from 'react-router-dom';

export default function AdminPage(){
  return (
    <Routes>
      <Route index element={<AdminLogin/>} />
      <Route path="dashboard" element={<AdminDashboard/>} />
    </Routes>
  );
}
