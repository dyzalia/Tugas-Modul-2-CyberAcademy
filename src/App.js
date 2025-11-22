import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import StudentCard from './components/StudentCard';
import Kalkulator from './components/CalculatorPage';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-pink-100 to-green-100 p-10">
      
      <h1 className="text-5xl font-bold text-green-800 mb-10 drop-shadow-lg">
        Kartu Nama Mahasiswa
      </h1>

      <div className="flex flex-wrap justify-center">
        <StudentCard
          name="Dyza Azalia"
          nim="101012400041"
          dob="2 Desember 2005"
          hobby="Menulis dan mendengarkan musik"
        />
        <StudentCard
          name="Zalfa Khairunisa"
          nim="101012400170"
          dob="23 November 2005"
          hobby="Olahraga"
        />
        <StudentCard
          name="Muhammad Naufal Fadilah"
          nim="101012400114"
          dob="3 Maret 2006"
          hobby="Bermain Basket"
        />
      </div>

      <button
        className="mt-10 px-6 py-3 bg-green-500 hover:bg-pink-400 text-white font-bold rounded-2xl shadow-lg transition"
        onClick={() => navigate('/kalkulator')}
      >
        Lanjut ke Kalkulator
      </button>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kalkulator" element={<Kalkulator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;