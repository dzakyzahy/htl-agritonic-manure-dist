
// =============================================================================
// Waste Distribution & Transport Economics Model
// Sistem Distribusi Limbah Terpusat ke Pusat HTL Purwakarta
// =============================================================================

import { TRANSPORT_CONSTANTS } from './constants';
import { RegionPoultryData, calculateDailyManure, JABAR_POULTRY_DATA } from '../data/jabarPoultry';

export interface TransportCostBreakdown {
    fuelCost: number;          // Biaya BBM pulang-pergi (Rp/trip)
    tollCost: number;          // Biaya tol pulang-pergi (Rp/trip)
    maintenanceCost: number;   // Biaya maintenance pulang-pergi (Rp/trip)
    driverWage: number;        // Upah supir per trip (Rp/trip)
    totalPerTrip: number;      // Total biaya per trip (Rp)
    totalPerTon: number;       // Biaya per ton limbah (Rp/ton)
}

export interface RegionDistribution {
    region: RegionPoultryData;
    dailyManureTon: number;        // Limbah harian (ton/hari)
    tripsPerDay: number;           // Jumlah trip truk per hari
    costBreakdown: TransportCostBreakdown;
    dailyTransportCost: number;    // Total biaya transport harian (Rp)
    annualTransportCost: number;   // Total biaya transport tahunan (Rp)
    annualManureTon: number;       // Total limbah tahunan (ton)
}

export interface DistributionSummary {
    totalDailyManure: number;       // Total limbah harian Jabar (ton)
    totalAnnualManure: number;      // Total limbah tahunan Jabar (ton)
    totalDailyTransportCost: number;
    totalAnnualTransportCost: number;
    avgCostPerTon: number;          // Rata-rata biaya per ton limbah
    totalTripsPerDay: number;       // Total trip truk per hari
    regions: RegionDistribution[];
}

// Hitung biaya transport per trip berdasarkan jarak
export function calculateTransportCost(distanceKm: number, truckCapacity: number = TRANSPORT_CONSTANTS.TRUCK_CAPACITY_CDD): TransportCostBreakdown {
    const roundTripKm = distanceKm * 2;

    // Biaya BBM (pulang-pergi)
    const fuelLiters = roundTripKm / TRANSPORT_CONSTANTS.TRUCK_FUEL_CONSUMPTION;
    const fuelCost = fuelLiters * TRANSPORT_CONSTANTS.SOLAR_INDUSTRI_PRICE;

    // Biaya tol (pulang-pergi)
    const tollCost = roundTripKm * TRANSPORT_CONSTANTS.TOLL_COST_PER_KM;

    // Biaya maintenance (pulang-pergi)
    const maintenanceCost = roundTripKm * TRANSPORT_CONSTANTS.MAINTENANCE_PER_KM;

    // Upah supir
    const driverWage = TRANSPORT_CONSTANTS.DRIVER_WAGE_PER_TRIP;

    const totalPerTrip = fuelCost + tollCost + maintenanceCost + driverWage;
    const totalPerTon = totalPerTrip / truckCapacity;

    return {
        fuelCost: Math.round(fuelCost),
        tollCost: Math.round(tollCost),
        maintenanceCost: Math.round(maintenanceCost),
        driverWage,
        totalPerTrip: Math.round(totalPerTrip),
        totalPerTon: Math.round(totalPerTon),
    };
}

// Hitung distribusi per region
export function calculateRegionDistribution(region: RegionPoultryData): RegionDistribution {
    const dailyManureTon = calculateDailyManure(region);
    const truckCapacity = TRANSPORT_CONSTANTS.TRUCK_CAPACITY_CDD;
    const tripsPerDay = Math.ceil(dailyManureTon / truckCapacity);
    const costBreakdown = calculateTransportCost(region.distanceToPusat, truckCapacity);
    const dailyTransportCost = costBreakdown.totalPerTrip * tripsPerDay;
    const annualTransportCost = dailyTransportCost * TRANSPORT_CONSTANTS.OPERATING_DAYS;
    const annualManureTon = dailyManureTon * TRANSPORT_CONSTANTS.OPERATING_DAYS;

    return {
        region,
        dailyManureTon,
        tripsPerDay,
        costBreakdown,
        dailyTransportCost,
        annualTransportCost,
        annualManureTon,
    };
}

// Hitung distribusi seluruh Jawa Barat
export function calculateDistributionSummary(): DistributionSummary {
    const regions = JABAR_POULTRY_DATA.map(calculateRegionDistribution);

    const totalDailyManure = regions.reduce((s, r) => s + r.dailyManureTon, 0);
    const totalAnnualManure = totalDailyManure * TRANSPORT_CONSTANTS.OPERATING_DAYS;
    const totalDailyTransportCost = regions.reduce((s, r) => s + r.dailyTransportCost, 0);
    const totalAnnualTransportCost = regions.reduce((s, r) => s + r.annualTransportCost, 0);
    const avgCostPerTon = totalAnnualTransportCost / totalAnnualManure;
    const totalTripsPerDay = regions.reduce((s, r) => s + r.tripsPerDay, 0);

    return {
        totalDailyManure,
        totalAnnualManure,
        totalDailyTransportCost,
        totalAnnualTransportCost,
        avgCostPerTon: Math.round(avgCostPerTon),
        totalTripsPerDay,
        regions: regions.sort((a, b) => b.dailyManureTon - a.dailyManureTon), // Sort by largest volume
    };
}
