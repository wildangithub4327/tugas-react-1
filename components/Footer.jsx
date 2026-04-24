import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-4 my-4 border-top text-center bg-white">
      <ul className="nav justify-content-center pb-3 mb-3">
        <li className="nav-item"><Link to="/" className="nav-link px-3 text-body-secondary">Home</Link></li>
        <li className="nav-item"><a href="/#album" className="nav-link px-3 text-body-secondary">Books</a></li>
        <li className="nav-item"><Link to="/team" className="nav-link px-3 text-body-secondary">Team</Link></li>
        <li className="nav-item"><Link to="/contact" className="nav-link px-3 text-body-secondary">Contact</Link></li>
      </ul>
      <p className="text-body-secondary">&copy; 2025 MyBookstore Company</p>
    </footer>
  );
}