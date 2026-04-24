import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Komponen (yang tetap)
import Header from './components/Header';
import Footer from './components/Footer';

// Import Pages (halaman utama yang berubah-ubah)
import Home from './pages/Home';
import Team from './pages/Team';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      {/* Header dan Footer di luar Routes supaya dia muncul terus di semua halaman */}
      <Header />
      
      <Routes>
        {/* Di sini pusat navigasi lu */}
        <Route path="/" element={<Home />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
      <Footer />
    </Router>
  );
}

export default App;