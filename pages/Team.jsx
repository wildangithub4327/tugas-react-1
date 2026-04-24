import React from 'react';
import wilson1 from '../wilson1.jpeg'; // Sesuaikan path
import wilson2 from '../wilson2.png';
import wilson3 from '../wilson3.jpeg';

export default function Team() {
  const teamMembers = [
    { name: "The ruk", role: "Frontend Developer", img: wilson1, desc: "Ahli dalam membangun antarmuka web." },
    { name: "Wilson", role: "UI/UX Designer", img: wilson2, desc: "Berfokus pada pengalaman pengguna." },
    { name: "Wildan", role: "Backend Developer", img: wilson3, desc: "Spesialis database." },
  ];
  return (
    <div className="container marketing py-5">
      <h1 className="text-center fw-bold mb-5">Our Team</h1>
      <div className="row">
        {teamMembers.map((member, index) => (
          <div className="col-lg-4 text-center" key={index}>
            <img src={member.img} className="rounded-circle" width="140" height="140" style={{ objectFit: 'cover' }} />
            <h2>{member.name}</h2>
            <p className="text-primary fw-bold">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}