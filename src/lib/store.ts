
import { create } from 'zustand';
import { FeedstockType, FEEDSTOCK_TYPES, DEFAULT_FEEDSTOCK, CatalystType, CATALYST_TYPES, CATALYST_DATA } from '@/lib/simulation/constants';
import { runSimulation, SimulationState } from '@/lib/simulation/kineticModel';
import { calculateEconomics, EconomicResult } from '@/lib/simulation/economics';
import { calculateDistributionSummary, DistributionSummary } from '@/lib/simulation/distribution';

interface SimulationStore {
    // Inputs
    feedstockType: FeedstockType;
    feedstockMass: number;
    temperature: number;
    pressure: number;
    retentionTime: number;
    useRealFeedstockPrice: boolean;
    catalystType: CatalystType;
    includeTransportCost: boolean;

    // Results
    isSimulating: boolean;
    simulationData: SimulationState[];
    yieldMeasures: {
        bioOilYield: number;
        gasYield: number;
        charYield: number;
        aqueousYield: number;
        hhv?: number;
        err?: number;
    };
    optimizationData: any[];
    economicResults: EconomicResult | null;
    distributionSummary: DistributionSummary | null;

    // Actions
    setFeedstockType: (type: FeedstockType) => void;
    setParams: (params: Partial<SimulationStore>) => void;
    setCatalystType: (type: CatalystType) => void;
    toggleRealFeedstockPrice: () => void;
    toggleTransportCost: () => void;
    runSimulation: () => Promise<void>;
    loadDistribution: () => void;
}

export const useSimulationStore = create<SimulationStore>((set, get) => ({
    feedstockType: FEEDSTOCK_TYPES.CHICKEN,
    feedstockMass: 50,
    temperature: 320,
    pressure: 18,
    retentionTime: 45,
    useRealFeedstockPrice: false,
    catalystType: CATALYST_TYPES.NONE,
    includeTransportCost: false,

    isSimulating: false,
    simulationData: [],
    optimizationData: [],
    yieldMeasures: { bioOilYield: 0, gasYield: 0, charYield: 0, aqueousYield: 0 },
    economicResults: null,
    distributionSummary: null,

    setFeedstockType: (type) => set({ feedstockType: type }),
    setParams: (params) => set((state) => ({ ...state, ...params })),
    setCatalystType: (type) => set({ catalystType: type }),
    toggleRealFeedstockPrice: () => set((state) => ({ useRealFeedstockPrice: !state.useRealFeedstockPrice })),
    toggleTransportCost: () => set((state) => ({ includeTransportCost: !state.includeTransportCost })),

    loadDistribution: () => {
        const summary = calculateDistributionSummary();
        set({ distributionSummary: summary });
    },

    runSimulation: async () => {
        set({ isSimulating: true });
        await new Promise(resolve => setTimeout(resolve, 1500));

        const { feedstockType, temperature, retentionTime, feedstockMass, pressure, catalystType } = get();
        const feedstock = DEFAULT_FEEDSTOCK[feedstockType];
        const catalystData = CATALYST_DATA[catalystType];

        // Run Kinetic Model with catalyst
        const kineticResults = runSimulation(
            feedstock, temperature, pressure, retentionTime,
            { Ea: 120, A: 1.5e8 },
            catalystData.yieldBoost,
            catalystData.hhvBoost,
        );

        // Load distribution summary for transport cost
        const distSummary = calculateDistributionSummary();

        // Run Economics
        const economicInput = {
            opexBase: 8_500_000_000,
            capacityTonPerYear: feedstockMass * 300,
            bioOilPrice: 13500,
            years: 10,
            taxRate: 0.22,
            discountRate: 0.1,
            bioOilYield: kineticResults.measures.bioOilYield,
            temperature: temperature,
            pressure: get().pressure,
            useRealFeedstockPrice: get().useRealFeedstockPrice,
            feedstockType: feedstockType,
            catalystType: catalystType,
            includeTransportCost: get().includeTransportCost,
            annualTransportCost: distSummary.totalAnnualTransportCost,
        };
        const econResults = calculateEconomics(economicInput);

        set({
            isSimulating: false,
            simulationData: kineticResults.results,
            yieldMeasures: kineticResults.measures,
            optimizationData: kineticResults.optimizationData,
            economicResults: econResults,
            distributionSummary: distSummary,
        });
    }
}));
