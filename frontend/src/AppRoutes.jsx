import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import ApplyPage from './pages/ApplyPage';
import StatusPage from './pages/StatusPage';
import Header from './components/Common/Header';
import Footer from './components/Common/Footer';

export default function AppRoutes(){
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/admin/*" element={<AdminPage/>} />
        <Route path="/apply/:hostelId" element={<ApplyPage/>} />
        <Route path="/status/:applicationId" element={<StatusPage/>} />
        <Route path="/" element={<HomePage/>} />
      </Routes>
      <Footer />
    </Router>
  );
}
