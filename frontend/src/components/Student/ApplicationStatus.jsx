import React, {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import studentService from '../../services/studentService';
import {downloadAdmissionPDF} from '../../utils/pdf';

export default function ApplicationStatus(){
  const {applicationId} = useParams();
  const [app,setApp]=useState(null);

  useEffect(()=>{
    (async ()=>{
      try{ const res = await studentService.getApplication(applicationId); setApp(res.data);}catch(e){console.error(e)}
    })();
  },[applicationId]);

  if(!app) return <div style={{padding:20}}>Loading...</div>;

  return (
    <div style={{padding:20}}>
      <h2>Application Status</h2>
      <p><strong>Name:</strong> {app.name}</p>
      <p><strong>Hostel:</strong> {app.hostelName}</p>
      <p><strong>Status:</strong> {app.status}</p>
      {app.status === 'approved' && (
        <button onClick={()=>downloadAdmissionPDF(app)}>Download Admission PDF</button>
      )}
    </div>
  );
}
