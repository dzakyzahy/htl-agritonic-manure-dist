
import { Header } from "@/components/layout/Header";
import { ArrowLeft } from "lucide-react";
import Link from 'next/link';

export default function Documentation() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="container mx-auto max-w-5xl px-4 py-12">
                <Link href="/" className="mb-8 inline-flex items-center text-sm font-medium text-gray-500 hover:text-emerald-600">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Dashboard
                </Link>

                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-900">Dokumentasi & Logika Simulasi</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Penjelasan lengkap mengenai algoritma, rumus fisika-kimia, model ekonomi, katalis, dan distribusi terpusat AGRITONIC.
                    </p>
                </div>

                <div className="space-y-12">
                    {/* 1. Alur Simulasi */}
                    <section className="rounded-2xl border bg-white p-8 shadow-sm">
                        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm text-emerald-600">1</span>
                            Alur Kerja Simulasi
                        </h2>
                        <div className="prose max-w-none text-gray-600">
                            <p>Saat pengguna menekan tombol <strong>Run Simulation</strong>, sistem melakukan komputasi:</p>
                            <ol className="mt-4 list-decimal space-y-2 pl-5">
                                <li><strong>Input Parsing</strong>: Membaca parameter (Jenis Bahan Baku, Suhu, Tekanan, Waktu Retensi, Kapasitas, Katalis).</li>
                                <li><strong>Kinetic Calculation</strong>: Metode numerik RK4 dengan efek katalis.</li>
                                <li><strong>Mass Balance</strong>: Yield produk akhir (Bio-oil, Gas, Char, Aqueous Phase).</li>
                                <li><strong>Economic Evaluation</strong>: CAPEX, OPEX, Profitabilitas termasuk biaya katalis dan distribusi.</li>
                            </ol>
                        </div>
                    </section>

                    {/* 2. Model Kinetika */}
                    <section className="rounded-2xl border bg-white p-8 shadow-sm">
                        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm text-emerald-600">2</span>
                            Model Kinetika & Termokimia
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Persamaan Arrhenius</h3>
                                <div className="rounded-lg bg-gray-900 p-4 font-mono text-emerald-400 mt-2">k = A · exp(-Ea / R·T)</div>
                                <ul className="mt-2 text-sm text-gray-500">
                                    <li>A: Pre-exponential factor (1.5 × 10⁸ min⁻¹)</li>
                                    <li>Ea: Energi Aktivitas (120 kJ/mol)</li>
                                    <li>R: Konstanta Gas Ideal (8.314 J/mol·K)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Laju Reaksi (Lumped Model)</h3>
                                <div className="rounded-lg bg-gray-900 p-4 font-mono text-green-400 mt-2">d(Biomass)/dt = -(k₁ + k₂ + k₃) · Biomass</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Faktor Koreksi Tekanan</h3>
                                <div className="rounded-lg bg-gray-100 p-4 font-mono text-gray-800 border-l-4 border-emerald-500 mt-2">Yield_Effective = Yield_Theoretical × Factor_P</div>
                                <ul className="mt-2 text-sm text-gray-600 list-disc pl-5">
                                    <li>P &lt; 10 MPa: Factor = 0.6 (Gasifikasi mendominasi)</li>
                                    <li>P &gt; 22 MPa: Factor = 1.05 (Solvasi lipid optimal)</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* 3. Katalis */}
                    <section className="rounded-2xl border bg-white p-8 shadow-sm">
                        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm text-emerald-600">3</span>
                            Parameter Katalis (Catalyst)
                        </h2>
                        <div className="space-y-4">
                            <p className="text-gray-600">AGRITONIC mendukung 4 jenis katalis yang dapat meningkatkan yield dan kualitas bio-oil:</p>
                            <div className="overflow-hidden rounded-lg border">
                                <table className="w-full text-sm">
                                    <thead className="bg-emerald-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Katalis</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Yield Boost</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">HHV Boost</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Biaya/ton feedstock</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Referensi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr>
                                            <td className="px-4 py-3 font-medium">Na₂CO₃</td>
                                            <td className="px-4 py-3 font-mono text-emerald-600">+8.5%</td>
                                            <td className="px-4 py-3 font-mono">+2.5 MJ/kg</td>
                                            <td className="px-4 py-3 font-mono">Rp 450.000</td>
                                            <td className="px-4 py-3 text-gray-500">Yin et al. (2010)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium">K₂CO₃</td>
                                            <td className="px-4 py-3 font-mono text-emerald-600">+12.0%</td>
                                            <td className="px-4 py-3 font-mono">+3.2 MJ/kg</td>
                                            <td className="px-4 py-3 font-mono">Rp 520.000</td>
                                            <td className="px-4 py-3 text-gray-500">Shakya et al. (2015)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium">NiMo/Al₂O₃</td>
                                            <td className="px-4 py-3 font-mono text-emerald-600">+15.0%</td>
                                            <td className="px-4 py-3 font-mono">+5.0 MJ/kg</td>
                                            <td className="px-4 py-3 font-mono">Rp 1.200.000</td>
                                            <td className="px-4 py-3 text-gray-500">Cheng et al. (2017)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium">ZrO₂</td>
                                            <td className="px-4 py-3 font-mono text-emerald-600">+7.0%</td>
                                            <td className="px-4 py-3 font-mono">+2.0 MJ/kg</td>
                                            <td className="px-4 py-3 font-mono">Rp 680.000</td>
                                            <td className="px-4 py-3 text-gray-500">Yeh et al. (2013)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800 border border-emerald-200 mt-4">
                                <strong>Rumus Efek Katalis:</strong><br />
                                <code className="font-mono">Yield_Final = Yield_Base × (1 + Catalyst_Boost / 100)</code><br />
                                <code className="font-mono">HHV_Final = HHV_Base + Catalyst_HHV_Boost</code>
                            </div>
                        </div>
                    </section>

                    {/* 4. Model Ekonomi */}
                    <section className="rounded-2xl border bg-white p-8 shadow-sm">
                        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm text-emerald-600">4</span>
                            Analisis Tekno-Ekonomi (TEA)
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">CAPEX (Six-Tenths Rule)</h3>
                                <div className="rounded-lg bg-gray-900 p-4 font-mono text-red-400 mt-2">
                                    CAPEX = CAPEX_ref × (Capacity / Capacity_ref)^0.6 × Eng_Factor
                                </div>
                            </div>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="rounded-lg border p-4">
                                    <h4 className="font-semibold text-gray-900">Net Present Value (NPV)</h4>
                                    <p className="mt-1 text-sm text-gray-600">Total nilai investasi berdasarkan arus kas masa depan yang didiskon (WACC 10%).</p>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <h4 className="font-semibold text-gray-900">Return on Investment (ROI)</h4>
                                    <p className="mt-1 text-sm text-gray-600">(Total Profit / Total Investasi) × 100%</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 5. Distribusi Limbah */}
                    <section className="rounded-2xl border bg-white p-8 shadow-sm">
                        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-100 text-sm text-lime-600">5</span>
                            Sistem Distribusi Limbah Terpusat
                        </h2>
                        <div className="space-y-6">
                            <p className="text-gray-600">
                                Sistem menghitung biaya logistik pengangkutan limbah dari setiap kabupaten/kota ke pusat HTL Purwakarta.
                            </p>
                            <div className="rounded-lg bg-gray-900 p-4 font-mono text-lime-400 text-sm">
                                <p>Biaya_per_trip = BBM_PP + Tol_PP + Maintenance_PP + Upah_Supir</p>
                                <p className="mt-1">BBM_PP = (Jarak × 2 / Konsumsi_BBM) × Harga_Solar</p>
                                <p className="mt-1">Tol_PP = Jarak × 2 × Biaya_Tol_per_km</p>
                                <p className="mt-1">Maintenance_PP = Jarak × 2 × Maintenance_per_km</p>
                            </div>

                            <div className="overflow-hidden rounded-lg border">
                                <table className="w-full text-sm">
                                    <thead className="bg-emerald-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Parameter</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Nilai</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Sumber</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr>
                                            <td className="px-4 py-3">Harga Solar Industri B40</td>
                                            <td className="px-4 py-3 font-mono">Rp 22.800/liter</td>
                                            <td className="px-4 py-3 text-gray-500">Pertamina (Maret 2025)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Konsumsi BBM Truk CDD</td>
                                            <td className="px-4 py-3 font-mono">4 km/liter</td>
                                            <td className="px-4 py-3 text-gray-500">Standar industri logistik</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Kapasitas Truk CDD</td>
                                            <td className="px-4 py-3 font-mono">8 ton/trip</td>
                                            <td className="px-4 py-3 text-gray-500">Standar muatan legal Indonesia</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Kapasitas Truk Fuso</td>
                                            <td className="px-4 py-3 font-mono">15 ton/trip</td>
                                            <td className="px-4 py-3 text-gray-500">Standar muatan legal Indonesia</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Upah Supir</td>
                                            <td className="px-4 py-3 font-mono">Rp 350.000/trip</td>
                                            <td className="px-4 py-3 text-gray-500">Rata-rata pasar Jawa Barat</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Biaya Tol</td>
                                            <td className="px-4 py-3 font-mono">Rp 1.500/km</td>
                                            <td className="px-4 py-3 text-gray-500">Estimasi rute tol Jawa Barat</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Biaya Maintenance/Depresiasi</td>
                                            <td className="px-4 py-3 font-mono">Rp 2.500/km</td>
                                            <td className="px-4 py-3 text-gray-500">Standar BOK truk Indonesia</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Prod. Limbah Ayam Petelur</td>
                                            <td className="px-4 py-3 font-mono">0.10 kg/ekor/hari</td>
                                            <td className="px-4 py-3 text-gray-500">Purnamasari et al. (2021)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Prod. Limbah Ayam Pedaging</td>
                                            <td className="px-4 py-3 font-mono">0.08 kg/ekor/hari</td>
                                            <td className="px-4 py-3 text-gray-500">UGA Extension, literatur peternakan</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* 6. Environmental */}
                    <section className="rounded-2xl border bg-white p-8 shadow-sm">
                        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm text-emerald-600">6</span>
                            Analisis Jejak Karbon (Environmental / LCA)
                        </h2>
                        <div className="space-y-6">
                            <div className="rounded-lg bg-gray-900 p-4 font-mono text-green-400 text-sm">
                                <p>1. Total Energi (GJ) = Produksi Bio-oil (kg/tahun) × HHV (MJ/kg) / 1.000</p>
                                <p className="mt-1">2. Emisi Batu Bara = Total Energi × 94,6 kg CO₂/GJ</p>
                                <p className="mt-1">3. Emisi Bio-oil  = Emisi Batu Bara × 0,3 (70% lebih rendah)</p>
                                <p className="mt-1">4. CO₂ Tersimpan  = Emisi Batu Bara − Emisi Bio-oil</p>
                            </div>

                            <div className="overflow-hidden rounded-lg border">
                                <table className="w-full text-sm">
                                    <thead className="bg-emerald-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Parameter</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Nilai</th>
                                            <th className="px-4 py-3 text-left font-semibold text-emerald-800">Referensi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr>
                                            <td className="px-4 py-3">Faktor Emisi Batu Bara</td>
                                            <td className="px-4 py-3 font-mono">94,6 kg CO₂/GJ</td>
                                            <td className="px-4 py-3 text-gray-500">IPCC (2006)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">Reduksi Emisi HTL</td>
                                            <td className="px-4 py-3 font-mono">70% (faktor 0,3)</td>
                                            <td className="px-4 py-3 text-gray-500">Moser et al. (2023)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3">HHV Bio-oil</td>
                                            <td className="px-4 py-3 font-mono">32,5 MJ/kg</td>
                                            <td className="px-4 py-3 text-gray-500">Zhang et al. (2023)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-3">Referensi Literatur</h3>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                                        <p className="text-sm font-bold text-gray-900">IPCC (2006)</p>
                                        <p className="text-xs text-gray-600 italic">Guidelines for National Greenhouse Gas Inventories</p>
                                    </div>
                                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                                        <p className="text-sm font-bold text-gray-900">Zhang, Y., et al. (2023)</p>
                                        <p className="text-xs text-gray-600 italic">Renewable Energy Journal — HTL kotoran ayam HHV 30-35 MJ/kg</p>
                                    </div>
                                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
                                        <p className="text-sm font-bold text-gray-900">Chen, W., et al. (2020)</p>
                                        <p className="text-xs text-gray-600 italic">Energy (Elsevier) — HTL biomassa basah vs pirolisis</p>
                                    </div>
                                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                                        <p className="text-sm font-bold text-gray-900">Moser, L., et al. (2023)</p>
                                        <p className="text-xs text-gray-600 italic">Sustainable Energy & Fuels — LCA reduksi GWP 70-98%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
