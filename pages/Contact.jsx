import React from 'react';

export default function Contact() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 card shadow border-0 p-4">
          <h2 className="text-center mb-4 text-primary">Hubungi Kami</h2>
          <form>
            <div className="mb-3"><label className="form-label">Nama</label><input type="text" className="form-control" /></div>
            <button type="submit" className="btn btn-primary w-100">Kirim</button>
          </form>
        </div>
      </div>
    </div>
  );
}