/**
 * Grafik.jsx
 * Bankaların şube sayılarına göre pazar payı dağılımını Pie Chart (Pasta Grafik) ile gösterir.
 * Görselleştirme için 'recharts' kütüphanesi kullanılmıştır.
 */
import { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Helmet } from 'react-helmet-async';

export default function Grafik() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    // API'den veriyi çekme
    useEffect(() => {
        axios.get('https://api.npoint.io/0f4bd4fa607e1f047d95')
            .then(res => {
                // Grafikte düzgün görünmesi için veriyi 'name' ve 'value' formatına çeviriyoruz
                const chartData = res.data.map(banka => ({
                    name: banka.bankaAdi,
                    value: banka.subeSayisi
                }));
                setData(chartData);
                setLoading(false);
            })
            .catch(err => console.error("Hata:", err));
    }, []);

    // Pasta grafik dilimleri için renk paleti
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

    if (loading) return <div className="p-6 text-xl">Grafik yükleniyor...</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow h-[600px] flex flex-col">
            <Helmet>
                <title>Sektörel Dağılım | TBB Analiz</title>
                <meta name="description" content="Bankaların şube sayılarına göre sektörel dağılım pastası." />
            </Helmet>

            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800">Sektörel Dağılım (Şube Sayısına Göre)</h2>
                <p className="text-gray-600">Hangi bankanın sektörde fiziksel olarak ne kadar yer kapladığını gösterir.</p>
            </div>

            {/* Recharts ile Pasta Grafik (Pie Chart) */}
            <div className="flex-1 w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={true}
                            label={({ name, percent }) => `${name} (%${(percent * 100).toFixed(0)})`}
                            outerRadius={150}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value} Şube`, 'Şube Sayısı']} />
                        <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}