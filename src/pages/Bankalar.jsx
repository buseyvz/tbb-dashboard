/**
 * Bankalar.jsx
 */
import { useState, useEffect } from 'react';
import axios from 'axios';
import DataTableLib from 'react-data-table-component';
import { Helmet } from 'react-helmet-async';

// Vite ESM uyumluluğu için küçük bir güvenlik önlemi
const DataTable = DataTableLib.default || DataTableLib;

export default function Bankalar({ role }) {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        id: null, bankaAdi: '', kategori: 'Kamu', subeSayisi: 0, calisanSayisi: 0, karlilikOrani: 0
    });

    useEffect(() => {
        axios.get('https://api.npoint.io/0f4bd4fa607e1f047d95')
            .then(res => {
                setData(res.data);
                setLoading(false);
            })
            .catch(err => console.error("Hata:", err));
    }, []);

    const filteredData = data.filter(item =>
        item.bankaAdi.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm("Bu bankayı silmek istediğinize emin misiniz?")) {
            setData(data.filter(item => item.id !== id));
        }
    };

    const openEditModal = (banka) => {
        setFormData(banka);
        setIsEditing(true);
        setShowModal(true);
    };

    const openAddModal = () => {
        setFormData({ id: Date.now(), bankaAdi: '', kategori: 'Kamu', subeSayisi: 0, calisanSayisi: 0, karlilikOrani: 0 });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (isEditing) {
            setData(data.map(item => item.id === formData.id ? formData : item));
        } else {
            setData([...data, formData]);
        }
        setShowModal(false);
    };

    const columns = [
        { name: 'Banka Adı', selector: row => row.bankaAdi, sortable: true },
        { name: 'Kategori', selector: row => row.kategori, sortable: true },
        { name: 'Şube Sayısı', selector: row => row.subeSayisi, sortable: true },
        { name: 'Çalışan Sayısı', selector: row => row.calisanSayisi, sortable: true },
        { name: 'Karlılık Oranı (%)', selector: row => `%${row.karlilikOrani}`, sortable: true },
        ...(role === 'Yönetici' ? [{
            name: 'İşlemler',
            cell: row => (
                <div className="flex gap-2">
                    <button onClick={() => openEditModal(row)} className="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600">Düzenle</button>
                    <button onClick={() => handleDelete(row.id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600">Sil</button>
                </div>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
        }] : [])
    ];

    if (loading) return <div className="p-6">Veriler yükleniyor...</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <Helmet>
                <title>Banka Karşılaştırma | TBB Analiz</title>
                <meta name="description" content="Bankaların şube, çalışan ve karlılık verilerinin tablosu ve yönetimi." />
            </Helmet>

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Banka Veri Tablosu</h2>
                {role === 'Yönetici' && (
                    <button onClick={openAddModal} className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700">
                        + Yeni Banka Ekle
                    </button>
                )}
            </div>

            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Banka Adında Ara..."
                    className="w-full md:w-1/3 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <DataTable
                columns={columns}
                data={filteredData}
                pagination
                highlightOnHover
                responsive
                noDataComponent="Eşleşen kayıt bulunamadı."
            />

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-96">
                        <h3 className="text-xl font-bold mb-4">{isEditing ? 'Bankayı Düzenle' : 'Yeni Banka Ekle'}</h3>
                        <form onSubmit={handleSave} className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Banka Adı</label>
                                <input type="text" required value={formData.bankaAdi} onChange={e => setFormData({ ...formData, bankaAdi: e.target.value })} className="w-full border p-2 rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Kategori</label>
                                <select value={formData.kategori} onChange={e => setFormData({ ...formData, kategori: e.target.value })} className="w-full border p-2 rounded">
                                    <option value="Kamu">Kamu</option>
                                    <option value="Özel">Özel</option>
                                </select>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-sm font-medium text-gray-700">Şube Sayısı</label>
                                    <input type="number" required value={formData.subeSayisi} onChange={e => setFormData({ ...formData, subeSayisi: Number(e.target.value) })} className="w-full border p-2 rounded" />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-sm font-medium text-gray-700">Karlılık (%)</label>
                                    <input type="number" step="0.1" required value={formData.karlilikOrani} onChange={e => setFormData({ ...formData, karlilikOrani: Number(e.target.value) })} className="w-full border p-2 rounded" />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-2 mt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">İptal</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}