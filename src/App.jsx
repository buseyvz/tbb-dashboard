/**
 * App.jsx
 */
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Dashboard from './pages/Dashboard';
import Bankalar from './pages/Bankalar';
import Grafik from './pages/Grafik';

function App() {
  const [role, setRole] = useState('Ziyaretçi');

  return (
    <HelmetProvider>
      <Router>
        <div className="flex h-screen bg-gray-100 font-sans">

          <aside className="w-64 bg-slate-800 text-white flex flex-col shadow-lg">
            <div className="p-6 text-xl font-bold border-b border-slate-700">
              TBB Analiz Paneli
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <Link to="/" className="block p-3 rounded hover:bg-slate-700 transition">
                📊 Gösterge Paneli
              </Link>
              <Link to="/bankalar" className="block p-3 rounded hover:bg-slate-700 transition">
                🏦 Banka Karşılaştırma
              </Link>
              <Link to="/grafik" className="block p-3 rounded hover:bg-slate-700 transition">
                🥧 Sektörel Dağılım
              </Link>
            </nav>
          </aside>

          <main className="flex-1 flex flex-col">
            <header className="bg-white p-4 shadow flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-700">Bankacılık Sektörü Performans Paneli</h2>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500">Mevcut Rol: <strong>{role}</strong></span>
                <button
                  onClick={() => setRole(role === 'Ziyaretçi' ? 'Yönetici' : 'Ziyaretçi')}
                  className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
                >
                  Rol Değiştir
                </button>
              </div>
            </header>

            <div className="p-6 overflow-auto">
              <Routes>
                <Route path="/" element={<Dashboard role={role} />} />
                <Route path="/grafik" element={<Grafik />} />                <Route path="/bankalar" element={<Bankalar role={role} />} />
              </Routes>
            </div>
          </main>
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;