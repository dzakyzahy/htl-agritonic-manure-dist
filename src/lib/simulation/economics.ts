
import { ECONOMIC_DEFAULTS, FEEDSTOCK_PRICE, FeedstockType, CATALYST_DATA, CatalystType, CATALYST_TYPES } from './constants';

export interface EconomicInput {
    opexBase: number;
    capacityTonPerYear: number;
    bioOilPrice: number;
    years: number;
    taxRate: number;
    discountRate: number;
    bioOilYield: number;
    temperature: number;
    pressure: number;
    useRealFeedstockPrice: boolean;
    feedstockType: FeedstockType;
    // NEW: Catalyst & Transport
    catalystType: CatalystType;
    includeTransportCost: boolean;
    annualTransportCost: number;
}

export interface FinancialMetrics {
    capex: number;
    npv: number;
    roi: number;
    paybackPeriod: number;
    cashFlows: number[];
    cumulativeCashFlows: number[];
}

export interface EconomicResult {
    annualRevenue: number;
    annualProfit: number;
    annualOpex: number;
    feedstockCost: number;
    catalystCost: number;
    transportCost: number;
    isbl: FinancialMetrics;
    tci: FinancialMetrics;
}

export const calculateEconomics = (input: EconomicInput): EconomicResult => {
    const { opexBase, capacityTonPerYear, bioOilPrice, years, taxRate, discountRate, bioOilYield, temperature, pressure, useRealFeedstockPrice, feedstockType, catalystType, includeTransportCost, annualTransportCost } = input;

    // --- 1. CAPEX Calculation ---
    const capacityTonPerDay = capacityTonPerYear / 300;
    const scaleRatio = capacityTonPerDay / ECONOMIC_DEFAULTS.ISBL_REF_CAPACITY;
    const isblBaseCost = ECONOMIC_DEFAULTS.CAPEX_ISBL_REF * Math.pow(scaleRatio, ECONOMIC_DEFAULTS.SCALING_FACTOR);

    let engineeringMultiplier = 1.0;
    if (pressure > 20) engineeringMultiplier += 0.15;
    if (pressure > 25) engineeringMultiplier += 0.25;
    if (temperature > 350) {
        const tempDiff = temperature - 350;
        const materialFactor = 0.1 * Math.exp(tempDiff / 100);
        engineeringMultiplier += materialFactor;
    }

    const isblFinalCost = isblBaseCost * engineeringMultiplier;
    const { INSTALLATION, CONTROLS, CIVIL, ENGINEERING } = ECONOMIC_DEFAULTS.LANG_FACTORS;
    const tciFactor = 1.0 + INSTALLATION + CONTROLS + CIVIL + ENGINEERING;
    const tciFinalCost = isblFinalCost * tciFactor;

    // --- 2. OPEX & Revenue ---
    const energyFactor = 1.0 + ((temperature - 300) / 1000) + ((pressure - 15) / 200);
    const adjustedOpex = opexBase * energyFactor;

    const bioOilMassTon = capacityTonPerYear * (bioOilYield / 100);
    const bioOilVolumeLiters = bioOilMassTon * 1000 / 0.95;

    const estimatedCharYield = Math.max(0, 40 - bioOilYield * 1.5);
    const charRevenue = (capacityTonPerYear * (estimatedCharYield / 100) * 1000) * 2000;
    const oilRevenue = bioOilVolumeLiters * bioOilPrice;
    const annualRevenue = oilRevenue + charRevenue;

    // Feedstock Cost
    let feedstockCost = 0;
    if (useRealFeedstockPrice) {
        const pricePerKg = FEEDSTOCK_PRICE[feedstockType] || 0;
        feedstockCost = capacityTonPerYear * 1000 * pricePerKg;
    }

    // Catalyst Cost
    const catalystData = CATALYST_DATA[catalystType] || CATALYST_DATA[CATALYST_TYPES.NONE];
    const catalystCost = catalystData.costPerTonFeedstock * capacityTonPerYear;

    // Transport Cost
    const transportCost = includeTransportCost ? annualTransportCost : 0;

    const grossProfitBase = annualRevenue - adjustedOpex - feedstockCost - catalystCost - transportCost;

    // --- 3. Financial Metrics ---
    const calculateMetrics = (capex: number): FinancialMetrics => {
        const depreciation = capex / years;
        const taxableIncome = grossProfitBase - depreciation;
        const tax = taxableIncome > 0 ? taxableIncome * taxRate : 0;
        const netProfit = grossProfitBase - tax;
        const annualCashFlow = netProfit + depreciation;

        const cashFlows: number[] = [];
        const cumulativeCashFlows: number[] = [];

        cashFlows.push(-capex);
        cumulativeCashFlows.push(-capex);

        let npv = -capex;

        for (let i = 1; i <= years; i++) {
            cashFlows.push(annualCashFlow);
            const currentCum = cumulativeCashFlows[i - 1] + annualCashFlow;
            cumulativeCashFlows.push(currentCum);
            npv += annualCashFlow / Math.pow(1 + discountRate, i);
        }

        const totalProfit = (annualCashFlow * years) - capex;
        const roi = (totalProfit / capex) * 100;

        let paybackPeriod = 0;
        if (annualCashFlow > 0) {
            paybackPeriod = capex / annualCashFlow;
        } else {
            paybackPeriod = 999;
        }

        return { capex, npv, roi, paybackPeriod, cashFlows, cumulativeCashFlows };
    };

    const metricsISBL = calculateMetrics(isblFinalCost);
    const metricsTCI = calculateMetrics(tciFinalCost);

    const depTCI = tciFinalCost / years;
    const taxIncTCI = grossProfitBase - depTCI;
    const annualProfitTCI = grossProfitBase - (taxIncTCI > 0 ? taxIncTCI * taxRate : 0);

    return {
        annualRevenue,
        annualProfit: annualProfitTCI,
        annualOpex: adjustedOpex,
        feedstockCost,
        catalystCost,
        transportCost,
        isbl: metricsISBL,
        tci: metricsTCI
    };
};
