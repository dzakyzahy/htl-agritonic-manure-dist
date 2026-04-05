
import { FeedstockComposition } from './constants';

export interface KineticParams {
    A: number;
    Ea: number;
    T: number;
}

export interface SimulationState {
    time: number;
    biomass: number;
    bioOil: number;
    gas: number;
    char: number;
}

export const calculateK = (A: number, Ea: number, T: number): number => {
    const R = 8.314;
    return A * Math.exp(-(Ea * 1000) / (R * T));
};

export const derivatives = (state: SimulationState, k: { k1: number, k2: number, k3: number }) => {
    const dBiomass = -(k.k1 + k.k2 + k.k3) * state.biomass;
    const dBioOil = k.k1 * state.biomass;
    const dGas = k.k2 * state.biomass;
    const dChar = k.k3 * state.biomass;
    return { dBiomass, dBioOil, dGas, dChar };
};

export const runSimulation = (
    feedstock: FeedstockComposition,
    temperatureC: number,
    pressureMPa: number,
    retentionTimeMin: number,
    params: { Ea: number, A: number },
    catalystYieldBoost: number = 0,
    catalystHhvBoost: number = 0,
): { results: SimulationState[], measures: any, optimizationData: any[] } => {
    const T = temperatureC + 273.15;

    let pressureFactor = 1.0;
    if (pressureMPa < 10) pressureFactor = 0.6;
    else if (pressureMPa < 15) pressureFactor = 0.9;
    else if (pressureMPa > 22) pressureFactor = 1.05;

    const kGlobal = calculateK(params.A * (pressureFactor), params.Ea, T);

    let dt = 0.5;
    if (kGlobal > 1e-6) {
        dt = Math.min(0.5, 0.1 / kGlobal);
    }
    dt = Math.max(0.001, dt);

    const steps = Math.ceil(retentionTimeMin / dt);

    const lipidYield = feedstock.lipid * 0.95 * pressureFactor;
    const proteinYield = feedstock.protein * 0.35 * pressureFactor;
    const carbYield = feedstock.carbohydrate * 0.10;

    let theoreticalBioOil = lipidYield + proteinYield + carbYield;

    // Apply catalyst yield boost
    theoreticalBioOil *= (1 + catalystYieldBoost / 100);

    let tempFactor = 1.0;
    if (temperatureC > 330) {
        if (temperatureC > 600) {
            tempFactor = 0.1;
        } else {
            tempFactor = 1.0 - ((temperatureC - 330) * 0.005);
        }
    } else if (temperatureC < 300) {
        tempFactor = 1.0 - ((300 - temperatureC) * 0.008);
    }
    tempFactor = Math.max(0.05, tempFactor);

    const predictedBioOilYield = theoreticalBioOil * tempFactor;

    let targetOilRatio = predictedBioOilYield / 100;
    let targetGasRatio = (feedstock.carbohydrate * 0.5 + feedstock.protein * 0.2) / 100;
    if (temperatureC > 350) targetGasRatio *= 1.5;
    if (temperatureC > 500) targetGasRatio *= 4.0;

    const totalReactiveEstimate = targetOilRatio + targetGasRatio;
    if (totalReactiveEstimate > 0.95) {
        const scaleFactor = 0.95 / totalReactiveEstimate;
        targetOilRatio *= scaleFactor;
        targetGasRatio *= scaleFactor;
    }

    let targetCharRatio = 1.0 - targetOilRatio - targetGasRatio;
    targetOilRatio = Math.max(0, targetOilRatio);
    targetGasRatio = Math.max(0, targetGasRatio);
    targetCharRatio = Math.max(0, targetCharRatio);

    const k1 = kGlobal * targetOilRatio;
    const k2 = kGlobal * targetGasRatio;
    const k3 = kGlobal * targetCharRatio;

    const results: SimulationState[] = [];
    let state: SimulationState = {
        time: 0,
        biomass: 1.0,
        bioOil: 0,
        gas: 0,
        char: 0
    };

    results.push({ ...state });

    const recordInterval = 0.5;
    let nextRecordTime = 0.1;

    for (let i = 0; i < steps; i++) {
        const k_rates = { k1, k2, k3 };

        const d1 = derivatives(state, k_rates);
        const state2: SimulationState = {
            ...state,
            time: state.time + dt / 2,
            biomass: state.biomass + d1.dBiomass * dt / 2,
            bioOil: state.bioOil + d1.dBioOil * dt / 2,
            gas: state.gas + d1.dGas * dt / 2,
            char: state.char + d1.dChar * dt / 2
        };
        const d2 = derivatives(state2, k_rates);

        const state3: SimulationState = {
            ...state,
            time: state.time + dt / 2,
            biomass: state.biomass + d2.dBiomass * dt / 2,
            bioOil: state.bioOil + d2.dBioOil * dt / 2,
            gas: state.gas + d2.dGas * dt / 2,
            char: state.char + d2.dChar * dt / 2
        };
        const d3 = derivatives(state3, k_rates);

        const state4: SimulationState = {
            ...state,
            time: state.time + dt,
            biomass: state.biomass + d3.dBiomass * dt,
            bioOil: state.bioOil + d3.dBioOil * dt,
            gas: state.gas + d3.dGas * dt,
            char: state.char + d3.dChar * dt
        };
        const d4 = derivatives(state4, k_rates);

        state.time += dt;
        state.biomass += (d1.dBiomass + 2 * d2.dBiomass + 2 * d3.dBiomass + d4.dBiomass) * dt / 6;
        state.bioOil += (d1.dBioOil + 2 * d2.dBioOil + 2 * d3.dBioOil + d4.dBioOil) * dt / 6;
        state.gas += (d1.dGas + 2 * d2.dGas + 2 * d3.dGas + d4.dGas) * dt / 6;
        state.char += (d1.dChar + 2 * d2.dChar + 2 * d3.dChar + d4.dChar) * dt / 6;

        if (state.time >= nextRecordTime || i === steps - 1) {
            results.push({ ...state });
            nextRecordTime += recordInterval;
        }
    }

    const measures = {
        bioOilYield: state.bioOil * 100,
        gasYield: state.gas * 100,
        charYield: state.char * 100,
        aqueousYield: 100 - (state.bioOil + state.gas + state.char) * 100,
    };

    if (measures.aqueousYield < 10) measures.aqueousYield = 15;

    const totalYield = measures.bioOilYield + measures.gasYield + measures.charYield + measures.aqueousYield;
    measures.bioOilYield = (measures.bioOilYield / totalYield) * 100;
    measures.gasYield = (measures.gasYield / totalYield) * 100;
    measures.charYield = (measures.charYield / totalYield) * 100;
    measures.aqueousYield = (measures.aqueousYield / totalYield) * 100;

    let estimatedHHV = 0;
    if (feedstock.lipid > 1.0) {
        estimatedHHV = 36 + (feedstock.lipid * 0.2) + ((temperatureC - 300) * 0.02);
    } else {
        estimatedHHV = 28 + (feedstock.protein * 0.1) + ((temperatureC - 300) * 0.015);
    }
    // Apply catalyst HHV boost
    estimatedHHV += catalystHhvBoost;

    const err = (measures.bioOilYield / 100) * estimatedHHV / 16.0 * 100;

    // Temperature Optimization Analysis
    const tempPoints = [250, 300, 325, 350, 375, 400];
    const optimizationData = tempPoints.map(t => {
        const calcY = (lipid: number, protein: number, carb: number, temp: number, catBoost: number) => {
            const lipidY = lipid * 0.95;
            const proteinY = protein * 0.35;
            const carbY = carb * 0.10;
            let tf = 1.0;
            if (temp > 330) tf = 1.0 - ((temp - 330) * 0.005);
            else if (temp < 300) tf = 1.0 - ((300 - temp) * 0.008);
            return (lipidY + proteinY + carbY) * (1 + catBoost / 100) * Math.max(0.1, tf);
        };

        const chickenY = calcY(1.97, 18.64, 19.62, t, catalystYieldBoost);
        const cowY = calcY(0.24, 12.5, 40.0, t, catalystYieldBoost);

        return { temp: t, Chicken: chickenY.toFixed(1), Cow: cowY.toFixed(1) };
    });

    return { results, measures: { ...measures, hhv: estimatedHHV, err }, optimizationData };
};
