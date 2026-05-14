/**
 * Dashboard.jsx
 * API'den verileri çekerek özet istatistik kartlarını (Stat Cards) ekranda gösterir.
 * SEO optimizasyonu için react-helmet-async kullanılmıştır.
 */
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';

export default function Dashboard({ role }) {
    // API'den gelecek verileri tutacağımız state
    const [data, setData] = useState([]);
    // Yüklenme durumunu tutacağımız state
    const [loading, setLoading] = useState(true);

    // Sayfa yüklendiğinde API'den veri çekme işlemi
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Senin oluşturduğun npoint API linki
                const response = await axios.get('https://api.npoint.io/0f4bd4fa607e1f047d95');
                setData(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Veri çekilirken hata oluştu:", error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // API'den gelen verilerle istatistik hesaplamaları
    const totalBanka = data.length;
    const totalSube = data.reduce((acc, banka) => acc + banka.subeSayisi, 0);
    const totalCalisan = data.reduce((acc, banka) => acc + banka.calisanSayisi, 0);
    const avgKarlilik = data.length > 0
        ? (data.reduce((acc, banka) => acc + banka.karlilikOrani, 0) / data.length).toFixed(2)
        : 0;

    if (loading) return <div className="text-center mt-10 text-xl">Veriler yükleniyor...</div>;

    return (
        <div>
            {/* SEO Optimizasyonu: Sayfa başlığı ve meta açıklamaları */}
            <Helmet>
                <title>Gösterge Paneli | TBB Analiz</title>
                <meta name="description" content="Bankacılık sektörü toplam şube, çalışan ve karlılık oranlarının genel özet paneli." />
            </Helmet>

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Sektör Özeti</h1>
                <p className="text-gray-600">Açık veri kaynağından çekilen anlık bankacılık verileri.</p>
            </div>

            {/* 4 Adet Stat Card (Hocanın 6. maddesi) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase">Toplam Banka</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{totalBanka}</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase">Toplam Şube</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{totalSube.toLocaleString('tr-TR')}</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase">Toplam Çalışan</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{totalCalisan.toLocaleString('tr-TR')}</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase">Ortalama Karlılık</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">%{avgKarlilik}</p>
                </div>

            </div>
        </div>
    );
}