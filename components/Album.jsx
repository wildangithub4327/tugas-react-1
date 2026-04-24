import React from 'react';
import foto1 from '../foto1.jpg'; 
import foto2 from '../foto2.jpg';
import foto3 from '../foto3.jpg';
import foto4 from '../foto4.jpg';
import foto5 from '../foto5.jpg';
import foto6 from '../foto6.jpg';
import foto7 from '../foto7.jpg';
import foto8 from '../foto8.jpg';
import foto9 from '../foto9.jpg';

export default function Album() {
  const daftarFoto = [foto1, foto2, foto3, foto4, foto5, foto6, foto7, foto8, foto9];

  return (
    <main id="album">
      <section className="py-5 text-center container bg-light rounded-3 my-4 border">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light display-5 text-primary">Best Seller</h1>
            <p className="lead text-body-secondary">Koleksi buku terlaris bulan ini.</p>
          </div>
        </div>
      </section>

      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
            {daftarFoto.map((foto, index) => (
              <div className="col" key={index}>
                <div className="card shadow-sm h-100">
                  <img src={foto} className="card-img-top" alt="Buku" style={{ height: '250px', objectFit: 'cover' }} />
                  <div className="card-body">
                    <h5 className="card-title">Koleksi Buku {index + 1}</h5>
                    <p className="card-text">Deskripsi singkat buku yang sangat menarik untuk dibaca di sini.</p>
                    
                    {/* Ini bagian tombol yang tadi hilang */}
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                        <button type="button" className="btn btn-sm btn-outline-secondary">Detail</button>
                      </div>
                      <small className="text-body-secondary">9 mins</small>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}