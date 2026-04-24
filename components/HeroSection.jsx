import React from 'react';

export default function HeroSection() {
    return (
        <div className="container my-5">
            <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg bg-white">
                <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
                    <h1 className="display-4 fw-bold lh-1 text-body-emphasis">Atomic Habits : Perubahan kecil yang luar biasa</h1>
                    <p className="lead text-muted mt-3">Cara mudah dan terbukti membentuk kebiasaan baik sedikit demi sedikit</p>
                    <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3 mt-4">
                        <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">Buy now</button>
                        <button type="button" className="btn btn-outline-secondary btn-lg px-4">Detail Produk</button>
                    </div>
                </div>
                <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg" style={{ height: '400px' }}>
                    <img className="rounded-lg-3 w-100 h-100" src="https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=720&auto=format&fit=crop" alt="Buku" style={{ objectFit: 'cover' }} />
                </div>
            </div>
        </div>
    );
}