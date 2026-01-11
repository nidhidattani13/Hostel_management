export function downloadAdmissionPDF(application) {
  const html = `
    <html><head><title>Admission - ${application.id}</title></head>
    <body>
      <h1>Admission Confirmation</h1>
      <p><strong>Applicant:</strong> ${application.name}</p>
      <p><strong>Hostel:</strong> ${application.hostelName}</p>
      <p><strong>Room:</strong> ${application.room || 'TBD'}</p>
      <p><strong>Status:</strong> ${application.status}</p>
    </body></html>
  `;

  const w = window.open('', '_blank');
  w.document.write(html);
  w.document.close();
  w.print();
}
