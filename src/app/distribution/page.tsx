"use client";

import { Header } from "@/components/layout/Header";
import { ArrowLeft, Truck, MapPin, Factory, TrendingUp } from "lucide-react";
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { calculateDistributionSummary, RegionDistribution } from '@/lib/simulation/distribution';
import { TRANSPORT_CONSTANTS } from '@/lib/simulation/constants';
import { HTL_CENTER, JABAR_POULTRY_DATA } from '@/lib/data/jabarPoultry';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const formatRp = (val: number) => {
    if (val >= 1e12) return `Rp ${(val / 1e12).toFixed(2)} T`;
    if (val >= 1e9) return `Rp ${(val / 1e9).toFixed(2)} M`;
    if (val >= 1e6) return `Rp ${(val / 1e6).toFixed(1)} Jt`;
    return `Rp ${val.toLocaleString('id-ID')}`;
};

const formatTon = (val: number) => val >= 1000 ? `${(val / 1000).toFixed(1)}K` : val.toFixed(1);

export default function DistributionPage() {
    const [selectedRegion, setSelectedRegion] = useState<RegionDistribution | null>(null);
    const summary = useMemo(() => calculateDistributionSummary(), []);

    const topRegions = summary.regions.slice(0, 10);
    const chartData = topRegions.map(r => ({
        name: r.region.name.length > 10 ? r.region.name.substring(0, 10) + '...' : r.region.name,
        fullName: r.region.name,
        limbah: Math.round(r.dailyManureTon),
        biaya: Math.round(r.dailyTransportCost / 1e6),
    }));

    const pieData = [
        { name: 'Ayam Ras Pedaging', value: 770905770, fill: '#059669' },
        { name: 'Ayam Ras Petelur', value: 52513258, fill: '#10b981' },
        { name: 'Ayam Buras', value: 30239110, fill: '#6ee7b7' },
        { name: 'Itik', value: 11465893, fill: '#a7f3d0' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="container mx-auto max-w-7xl px-4 py-12">
                <Link href="/" className="mb-8 inline-flex items-center text-sm font-medium text-gray-500 hover:text-emerald-600">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
                </Link>

                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-900">🚛 Sistem Distribusi Limbah Terpusat</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Analisis logistik pengangkutan limbah peternakan ayam dari 27 kabupaten/kota Jawa Barat ke pusat HTL Japfa di Purwakarta.
                    </p>
                </div>

                {/* Summary KPI Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                    <div className="rounded-xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50 p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <Factory className="h-5 w-5 text-emerald-600" />
                            <p className="text-sm font-medium text-emerald-700">Total Limbah Harian</p>
                        </div>
                        <p className="text-3xl font-bold text-emerald-800 font-mono">{summary.totalDailyManure.toFixed(0)} <span className="text-sm font-sans">ton/hari</span></p>
                        <p className="text-xs text-emerald-600 mt-1">{(summary.totalAnnualManure / 1000).toFixed(0)}K ton/tahun</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <Truck className="h-5 w-5 text-blue-600" />
                            <p className="text-sm font-medium text-gray-600">Total Trip Truk/Hari</p>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 font-mono">{summary.totalTripsPerDay.toLocaleString()} <span className="text-sm font-sans">trip</span></p>
                        <p className="text-xs text-gray-500 mt-1">Kapasitas CDD: {TRANSPORT_CONSTANTS.TRUCK_CAPACITY_CDD} ton/trip</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-5 w-5 text-amber-600" />
                            <p className="text-sm font-medium text-gray-600">Biaya Transport Harian</p>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 font-mono">{formatRp(summary.totalDailyTransportCost)}</p>
                        <p className="text-xs text-gray-500 mt-1">{formatRp(summary.totalAnnualTransportCost)} /tahun</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <MapPin className="h-5 w-5 text-red-500" />
                            <p className="text-sm font-medium text-gray-600">Biaya Rata-rata / Ton</p>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 font-mono">{formatRp(summary.avgCostPerTon)}</p>
                        <p className="text-xs text-gray-500 mt-1">Per ton limbah ke Purwakarta</p>
                    </div>
                </div>

                {/* Transport Parameters Reference */}
                <div className="rounded-xl border bg-emerald-50 p-5 mb-8">
                    <h3 className="text-sm font-bold text-emerald-800 mb-3">📋 Parameter Perhitungan Transport</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div><span className="text-emerald-600 font-medium">Solar Industri B40:</span> <span className="font-mono">Rp {TRANSPORT_CONSTANTS.SOLAR_INDUSTRI_PRICE.toLocaleString()}/L</span></div>
                        <div><span className="text-emerald-600 font-medium">Konsumsi BBM:</span> <span className="font-mono">{TRANSPORT_CONSTANTS.TRUCK_FUEL_CONSUMPTION} km/L</span></div>
                        <div><span className="text-emerald-600 font-medium">Kapasitas CDD:</span> <span className="font-mono">{TRANSPORT_CONSTANTS.TRUCK_CAPACITY_CDD} ton</span></div>
                        <div><span className="text-emerald-600 font-medium">Upah Supir:</span> <span className="font-mono">Rp {TRANSPORT_CONSTANTS.DRIVER_WAGE_PER_TRIP.toLocaleString()}/trip</span></div>
                        <div><span className="text-emerald-600 font-medium">Biaya Tol:</span> <span className="font-mono">Rp {TRANSPORT_CONSTANTS.TOLL_COST_PER_KM.toLocaleString()}/km</span></div>
                        <div><span className="text-emerald-600 font-medium">Biaya Maintenance:</span> <span className="font-mono">Rp {TRANSPORT_CONSTANTS.MAINTENANCE_PER_KM.toLocaleString()}/km</span></div>
                        <div><span className="text-emerald-600 font-medium">Hari Operasional:</span> <span className="font-mono">{TRANSPORT_CONSTANTS.OPERATING_DAYS} hari/tahun</span></div>
                        <div><span className="text-emerald-600 font-medium">Pusat HTL:</span> <span className="font-mono">Purwakarta (Japfa)</span></div>
                    </div>
                    <p className="text-xs text-emerald-700 mt-3">Sumber: Pertamina (2025), BOK standar industri logistik Indonesia, estimasi rute Google Maps</p>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-8">
                    <div className="rounded-xl border bg-white p-6 shadow-sm">
                        <h3 className="mb-4 font-semibold text-gray-900">Top 10 Daerah — Produksi Limbah Harian (ton)</h3>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 60 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" angle={-45} textAnchor="end" tick={{ fontSize: 11 }} />
                                    <YAxis />
                                    <Tooltip formatter={(v: any, name: any) => name === 'limbah' ? `${v} ton/hari` : `Rp ${v} Jt/hari`}
                                        labelFormatter={(label: any) => {
                                            const found = chartData.find(d => d.name === label);
                                            return found ? found.fullName : label;
                                        }} />
                                    <Bar dataKey="limbah" name="Limbah" fill="#059669" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-sm">
                        <h3 className="mb-4 font-semibold text-gray-900">Komposisi Populasi Unggas Jawa Barat 2023</h3>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" labelLine={true}
                                        label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(1)}%`}
                                        outerRadius={110} dataKey="value">
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(v: any) => `${(Number(v) / 1e6).toFixed(1)} Juta ekor`} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* SVG Map Placeholder + Route Visual */}
                <div className="rounded-xl border bg-white p-6 shadow-sm mb-8">
                    <h3 className="mb-4 font-semibold text-gray-900">🗺️ Peta Distribusi Limbah ke Pusat HTL Purwakarta</h3>
                    <div className="relative w-full" style={{ height: 500 }}>
                        <svg viewBox="-108 -8 3.5 1.8" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                            {/* Background */}
                            <rect x="-108" y="-8" width="3.5" height="1.8" fill="#f0fdf4" rx="0.02" />

                            {/* Draw routes from each region to center */}
                            {summary.regions.map((r, i) => {
                                const scaleX = (lng: number) => lng - 214.5;
                                const scaleY = (lat: number) => lat + 0.5;
                                const x1 = scaleX(r.region.lng);
                                const y1 = scaleY(r.region.lat);
                                const cx = scaleX(HTL_CENTER.lng);
                                const cy = scaleY(HTL_CENTER.lat);
                                const opacity = Math.min(1, r.dailyManureTon / 5000);
                                const width = Math.max(0.003, Math.min(0.015, r.dailyManureTon / 20000));
                                return (
                                    <line key={i} x1={x1} y1={y1} x2={cx} y2={cy}
                                        stroke="#10b981" strokeWidth={width} opacity={0.3 + opacity * 0.5}
                                        strokeDasharray="0.01 0.005" />
                                );
                            })}

                            {/* Region dots */}
                            {summary.regions.map((r, i) => {
                                const scaleX = (lng: number) => lng - 214.5;
                                const scaleY = (lat: number) => lat + 0.5;
                                const x = scaleX(r.region.lng);
                                const y = scaleY(r.region.lat);
                                const radius = Math.max(0.01, Math.min(0.04, r.dailyManureTon / 15000));
                                return (
                                    <g key={i} onClick={() => setSelectedRegion(r)} style={{ cursor: 'pointer' }}>
                                        <circle cx={x} cy={y} r={radius} fill="#059669" opacity={0.8} stroke="#fff" strokeWidth={0.003} />
                                        {r.dailyManureTon > 2000 && (
                                            <text x={x} y={y - radius - 0.015} textAnchor="middle" fontSize="0.025" fill="#374151" fontWeight="bold">
                                                {r.region.name}
                                            </text>
                                        )}
                                    </g>
                                );
                            })}

                            {/* Center marker (Purwakarta) */}
                            {(() => {
                                const scaleX = (lng: number) => lng - 214.5;
                                const scaleY = (lat: number) => lat + 0.5;
                                const cx = scaleX(HTL_CENTER.lng);
                                const cy = scaleY(HTL_CENTER.lat);
                                return (
                                    <g>
                                        <circle cx={cx} cy={cy} r={0.03} fill="#dc2626" stroke="#fff" strokeWidth={0.005} />
                                        <circle cx={cx} cy={cy} r={0.05} fill="none" stroke="#dc2626" strokeWidth={0.003} opacity={0.5} />
                                        <text x={cx} y={cy - 0.06} textAnchor="middle" fontSize="0.03" fill="#dc2626" fontWeight="bold">
                                            PUSAT HTL
                                        </text>
                                        <text x={cx} y={cy - 0.035} textAnchor="middle" fontSize="0.02" fill="#991b1b">
                                            Purwakarta
                                        </text>
                                    </g>
                                );
                            })()}
                        </svg>
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-2">
                        Klik titik daerah untuk melihat detail. Ukuran titik ∝ volume limbah. Ketebalan jalur ∝ jumlah transport.
                    </p>
                </div>

                {/* Selected Region Detail */}
                {selectedRegion && (
                    <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-6 mb-8 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-bold text-emerald-800">📍 Detail: {selectedRegion.region.name}</h3>
                            <button onClick={() => setSelectedRegion(null)} className="text-sm text-gray-500 hover:text-gray-700">✕ Tutup</button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                                <p className="text-sm text-emerald-600">Jarak ke Pusat</p>
                                <p className="text-xl font-bold font-mono">{selectedRegion.region.distanceToPusat} km</p>
                            </div>
                            <div>
                                <p className="text-sm text-emerald-600">Limbah Harian</p>
                                <p className="text-xl font-bold font-mono">{selectedRegion.dailyManureTon.toFixed(1)} ton</p>
                            </div>
                            <div>
                                <p className="text-sm text-emerald-600">Trip Truk / Hari</p>
                                <p className="text-xl font-bold font-mono">{selectedRegion.tripsPerDay}</p>
                            </div>
                            <div>
                                <p className="text-sm text-emerald-600">Biaya / Trip</p>
                                <p className="text-xl font-bold font-mono">{formatRp(selectedRegion.costBreakdown.totalPerTrip)}</p>
                            </div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div><p className="text-xs text-gray-500">BBM/trip</p><p className="font-mono text-sm">{formatRp(selectedRegion.costBreakdown.fuelCost)}</p></div>
                            <div><p className="text-xs text-gray-500">Tol/trip</p><p className="font-mono text-sm">{formatRp(selectedRegion.costBreakdown.tollCost)}</p></div>
                            <div><p className="text-xs text-gray-500">Maintenance/trip</p><p className="font-mono text-sm">{formatRp(selectedRegion.costBreakdown.maintenanceCost)}</p></div>
                            <div><p className="text-xs text-gray-500">Biaya/ton</p><p className="font-mono text-sm">{formatRp(selectedRegion.costBreakdown.totalPerTon)}</p></div>
                        </div>
                        <div className="mt-4 p-3 bg-white rounded-lg">
                            <p className="text-sm"><strong>Populasi: </strong> 
                                Petelur: {selectedRegion.region.ayamRasPetelur.toLocaleString()} • 
                                Pedaging: {selectedRegion.region.ayamRasPedaging.toLocaleString()} • 
                                Buras: {selectedRegion.region.ayamBuras.toLocaleString()}</p>
                            <p className="text-sm mt-1"><strong>Biaya Transport Tahunan:</strong> {formatRp(selectedRegion.annualTransportCost)}</p>
                        </div>
                    </div>
                )}

                {/* Full Data Table */}
                <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                    <div className="p-6 border-b">
                        <h3 className="text-xl font-bold text-gray-900">📊 Tabel Distribusi Lengkap — 27 Kab/Kota Jawa Barat</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-emerald-50">
                                <tr>
                                    <th className="px-4 py-3 text-left font-semibold text-emerald-800">#</th>
                                    <th className="px-4 py-3 text-left font-semibold text-emerald-800">Kabupaten/Kota</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Petelur (ekor)</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Pedaging (ekor)</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Limbah (ton/hr)</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Jarak (km)</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Trip/Hari</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Biaya/Ton</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Biaya Harian</th>
                                    <th className="px-4 py-3 text-right font-semibold text-emerald-800">Biaya Tahunan</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {summary.regions.map((r, i) => (
                                    <tr key={i} className="hover:bg-emerald-50/50 cursor-pointer transition-colors" onClick={() => setSelectedRegion(r)}>
                                        <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                                        <td className="px-4 py-3 font-medium text-gray-900">{r.region.name}</td>
                                        <td className="px-4 py-3 text-right font-mono text-gray-700">{r.region.ayamRasPetelur.toLocaleString()}</td>
                                        <td className="px-4 py-3 text-right font-mono text-gray-700">{r.region.ayamRasPedaging.toLocaleString()}</td>
                                        <td className="px-4 py-3 text-right font-mono font-bold text-emerald-700">{r.dailyManureTon.toFixed(1)}</td>
                                        <td className="px-4 py-3 text-right font-mono text-gray-700">{r.region.distanceToPusat}</td>
                                        <td className="px-4 py-3 text-right font-mono text-gray-700">{r.tripsPerDay}</td>
                                        <td className="px-4 py-3 text-right font-mono text-gray-700">{formatRp(r.costBreakdown.totalPerTon)}</td>
                                        <td className="px-4 py-3 text-right font-mono text-amber-700">{formatRp(r.dailyTransportCost)}</td>
                                        <td className="px-4 py-3 text-right font-mono text-red-700">{formatRp(r.annualTransportCost)}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-emerald-100 font-bold">
                                <tr>
                                    <td colSpan={4} className="px-4 py-3 text-emerald-800">TOTAL JAWA BARAT</td>
                                    <td className="px-4 py-3 text-right font-mono text-emerald-800">{summary.totalDailyManure.toFixed(0)}</td>
                                    <td className="px-4 py-3 text-right text-gray-500">—</td>
                                    <td className="px-4 py-3 text-right font-mono text-emerald-800">{summary.totalTripsPerDay}</td>
                                    <td className="px-4 py-3 text-right font-mono text-emerald-800">{formatRp(summary.avgCostPerTon)}</td>
                                    <td className="px-4 py-3 text-right font-mono text-amber-800">{formatRp(summary.totalDailyTransportCost)}</td>
                                    <td className="px-4 py-3 text-right font-mono text-red-800">{formatRp(summary.totalAnnualTransportCost)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <p className="text-sm font-semibold text-amber-800">⚠️ Catatan Penting</p>
                    <ul className="mt-2 text-sm text-amber-700 list-disc pl-5 space-y-1">
                        <li>Data populasi unggas: BPS Jawa Barat 2023.</li>
                        <li>Perhitungan untuk <strong>sapi belum termasuk biaya distribusi terpusat</strong>.</li>
                        <li>Jarak menggunakan estimasi Google Maps (jalan raya utama).</li>
                        <li>Biaya BBM menggunakan harga Solar Industri B40 Pertamina (Maret 2025).</li>
                        <li>Asumsi semua limbah diangkut dengan truk CDD ({TRANSPORT_CONSTANTS.TRUCK_CAPACITY_CDD} ton). Penggunaan Fuso ({TRANSPORT_CONSTANTS.TRUCK_CAPACITY_FUSO} ton) dapat menurunkan jumlah trip.</li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
