import React from 'react';
import { Link, NavLink } from 'react-router-dom'; // 1. Tambahin NavLink di sini

export default function Header() {
  
  // Fungsi kecil biar kode di bawah gak kepanjangan (bikin rapi)
  const navLinkClass = ({ isActive }) => 
    isActive ? "nav-link text-warning px-3 fw-bold" : "nav-link text-white px-3";

  return (
    <header className="p-3 bg-primary text-white shadow-sm sticky-top">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <Link to="/" className="text-white text-decoration-none fs-4 fw-bold">
            <i className="fa-solid fa-book me-2"></i> MyBookstore
          </Link>
          
          <ul className="nav nav-pills">
            {/* Pakai NavLink biar bisa deteksi halaman aktif */}
            <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
            
            {/* Tetap pakai <a> karena ini anchor link (bukan route) */}
            <li><a href="/#album" className="nav-link text-white px-3">Books</a></li>
            
            <li><NavLink to="/team" className={navLinkClass}>Team</NavLink></li>
            <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>
          </ul>

          <div>
            <button type="button" className="btn btn-outline-light me-2">Login</button>
            <button type="button" className="btn btn-warning fw-bold">Register</button>
          </div>
        </div>
      </div>
    </header>
  );
}