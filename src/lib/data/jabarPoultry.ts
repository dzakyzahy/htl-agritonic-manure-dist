
// =============================================================================
// Data Populasi Ternak Unggas di Jawa Barat, 2023
// Sumber: BPS Jawa Barat / Dinas Peternakan Provinsi Jawa Barat
// =============================================================================

export interface RegionPoultryData {
    name: string;
    ayamBuras: number;       // Ayam Buras (ekor)
    ayamRasPetelur: number;  // Ayam Ras Petelur (ekor)
    ayamRasPedaging: number; // Ayam Ras Pedaging (ekor)
    itik: number;            // Itik / Itik Manila (ekor)
    distanceToPusat: number; // Jarak ke Pusat HTL Purwakarta (km)
    lat: number;             // Latitude (approx center)
    lng: number;             // Longitude (approx center)
}

// Produksi limbah per ekor per hari (kg)
// Sumber: Purnamasari et al. (2021), UGA Extension, literatur peternakan
export const MANURE_PRODUCTION_RATE = {
    ayamRasPetelur: 0.10,   // kg/ekor/hari (kadar air ~75%)
    ayamRasPedaging: 0.08,  // kg/ekor/hari (siklus singkat ~35 hari)
    ayamBuras: 0.06,        // kg/ekor/hari (free-range, lebih kecil)
    itik: 0.09,             // kg/ekor/hari
};

// Pusat HTL berada di Purwakarta (Japfa Comfeed facility)
export const HTL_CENTER = {
    name: "Pusat HTL Purwakarta (Japfa)",
    lat: -6.5565,
    lng: 107.4425,
};

export const JABAR_POULTRY_DATA: RegionPoultryData[] = [
    { name: "Bogor", ayamBuras: 2093638, ayamRasPetelur: 17152189, ayamRasPedaging: 161461646, itik: 300601, distanceToPusat: 95, lat: -6.5918, lng: 106.8060 },
    { name: "Sukabumi", ayamBuras: 1692903, ayamRasPetelur: 9347041, ayamRasPedaging: 72812982, itik: 80591, distanceToPusat: 130, lat: -6.9277, lng: 106.9300 },
    { name: "Cianjur", ayamBuras: 4925833, ayamRasPetelur: 6333695, ayamRasPedaging: 35008367, itik: 802975, distanceToPusat: 100, lat: -6.8171, lng: 107.1411 },
    { name: "Bandung", ayamBuras: 1561670, ayamRasPetelur: 828699, ayamRasPedaging: 23799859, itik: 325221, distanceToPusat: 70, lat: -6.9175, lng: 107.6191 },
    { name: "Garut", ayamBuras: 1690707, ayamRasPetelur: 543290, ayamRasPedaging: 6393062, itik: 66310, distanceToPusat: 120, lat: -7.2275, lng: 107.9089 },
    { name: "Tasikmalaya", ayamBuras: 2497645, ayamRasPetelur: 3480968, ayamRasPedaging: 36258870, itik: 320670, distanceToPusat: 180, lat: -7.3274, lng: 108.2207 },
    { name: "Ciamis", ayamBuras: 1543408, ayamRasPetelur: 4298087, ayamRasPedaging: 103907055, itik: 179436, distanceToPusat: 200, lat: -7.3348, lng: 108.3520 },
    { name: "Kuningan", ayamBuras: 663376, ayamRasPetelur: 3557655, ayamRasPedaging: 22342943, itik: 96324, distanceToPusat: 160, lat: -6.9757, lng: 108.4836 },
    { name: "Cirebon", ayamBuras: 1395843, ayamRasPetelur: 137952, ayamRasPedaging: 18719435, itik: 935354, distanceToPusat: 150, lat: -6.7320, lng: 108.5523 },
    { name: "Majalengka", ayamBuras: 1185490, ayamRasPetelur: 733156, ayamRasPedaging: 18537023, itik: 386124, distanceToPusat: 130, lat: -6.8365, lng: 108.2274 },
    { name: "Sumedang", ayamBuras: 611871, ayamRasPetelur: 975897, ayamRasPedaging: 15577778, itik: 90430, distanceToPusat: 90, lat: -6.8383, lng: 107.9197 },
    { name: "Indramayu", ayamBuras: 2047961, ayamRasPetelur: 97146, ayamRasPedaging: 30166326, itik: 3355345, distanceToPusat: 140, lat: -6.3365, lng: 108.3200 },
    { name: "Subang", ayamBuras: 1749662, ayamRasPetelur: 194092, ayamRasPedaging: 52171027, itik: 740731, distanceToPusat: 55, lat: -6.5714, lng: 107.7610 },
    { name: "Purwakarta", ayamBuras: 1773323, ayamRasPetelur: 2293831, ayamRasPedaging: 52889496, itik: 833150, distanceToPusat: 5, lat: -6.5565, lng: 107.4425 },
    { name: "Karawang", ayamBuras: 560429, ayamRasPetelur: 134223, ayamRasPedaging: 68872949, itik: 1999941, distanceToPusat: 45, lat: -6.3106, lng: 107.3374 },
    { name: "Bekasi", ayamBuras: 1087162, ayamRasPetelur: 386078, ayamRasPedaging: 11018849, itik: 398680, distanceToPusat: 80, lat: -6.2383, lng: 107.1700 },
    { name: "Bandung Barat", ayamBuras: 1708453, ayamRasPetelur: 337731, ayamRasPedaging: 11039286, itik: 368078, distanceToPusat: 65, lat: -6.8414, lng: 107.4613 },
    { name: "Pangandaran", ayamBuras: 339372, ayamRasPetelur: 428813, ayamRasPedaging: 1907707, itik: 22769, distanceToPusat: 250, lat: -7.6681, lng: 108.6514 },
    { name: "Kota Bogor", ayamBuras: 81898, ayamRasPetelur: 8669, ayamRasPedaging: 1107679, itik: 4491, distanceToPusat: 100, lat: -6.5971, lng: 106.8060 },
    { name: "Kota Sukabumi", ayamBuras: 44243, ayamRasPetelur: 652676, ayamRasPedaging: 13090365, itik: 3352, distanceToPusat: 135, lat: -6.9220, lng: 106.9270 },
    { name: "Kota Bandung", ayamBuras: 22888, ayamRasPetelur: 4362, ayamRasPedaging: 371465, itik: 2312, distanceToPusat: 75, lat: -6.9175, lng: 107.6191 },
    { name: "Kota Cirebon", ayamBuras: 19094, ayamRasPetelur: 50, ayamRasPedaging: 0, itik: 1883, distanceToPusat: 155, lat: -6.7063, lng: 108.5570 },
    { name: "Kota Bekasi", ayamBuras: 118436, ayamRasPetelur: 179363, ayamRasPedaging: 1879726, itik: 16351, distanceToPusat: 85, lat: -6.2383, lng: 106.9756 },
    { name: "Kota Depok", ayamBuras: 21059, ayamRasPetelur: 74568, ayamRasPedaging: 1681754, itik: 4900, distanceToPusat: 95, lat: -6.4025, lng: 106.7942 },
    { name: "Kota Cimahi", ayamBuras: 4590, ayamRasPetelur: 390, ayamRasPedaging: 215729, itik: 1190, distanceToPusat: 68, lat: -6.8723, lng: 107.5424 },
    { name: "Kota Tasikmalaya", ayamBuras: 732635, ayamRasPetelur: 264867, ayamRasPedaging: 6343932, itik: 115801, distanceToPusat: 175, lat: -7.3274, lng: 108.2207 },
    { name: "Kota Banjar", ayamBuras: 65521, ayamRasPetelur: 67770, ayamRasPedaging: 3330460, itik: 12883, distanceToPusat: 220, lat: -7.3700, lng: 108.5374 },
];

// Total Provinsi Jawa Barat
export const JABAR_TOTAL = {
    ayamBuras: 30239110,
    ayamRasPetelur: 52513258,
    ayamRasPedaging: 770905770,
    itik: 11465893,
};

// Menghitung total produksi limbah harian per region (ton/hari)
export function calculateDailyManure(region: RegionPoultryData): number {
    const manure =
        region.ayamRasPetelur * MANURE_PRODUCTION_RATE.ayamRasPetelur +
        region.ayamRasPedaging * MANURE_PRODUCTION_RATE.ayamRasPedaging +
        region.ayamBuras * MANURE_PRODUCTION_RATE.ayamBuras +
        region.itik * MANURE_PRODUCTION_RATE.itik;
    return manure / 1000; // kg -> ton
}

// Total limbah harian seluruh Jawa Barat (ton/hari)
export function calculateTotalDailyManure(): number {
    return JABAR_POULTRY_DATA.reduce((sum, r) => sum + calculateDailyManure(r), 0);
}
