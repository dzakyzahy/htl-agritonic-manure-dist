
export const FEEDSTOCK_TYPES = {
    CHICKEN: 'Kotoran Ayam',
    COW: 'Kotoran Sapi',
} as const;

export type FeedstockType = typeof FEEDSTOCK_TYPES[keyof typeof FEEDSTOCK_TYPES];

export interface FeedstockComposition {
    moisture: number;
    lipid: number;
    protein: number;
    carbohydrate: number;
    ash: number;
}

export const DEFAULT_FEEDSTOCK: Record<FeedstockType, FeedstockComposition> = {
    [FEEDSTOCK_TYPES.CHICKEN]: {
        moisture: 75,
        lipid: 1.97,
        protein: 18.64,
        carbohydrate: 19.62,
        ash: 59.77,
    },
    [FEEDSTOCK_TYPES.COW]: {
        moisture: 80,
        lipid: 0.24,
        protein: 12.5,
        carbohydrate: 45.0,
        ash: 42.26,
    }
};

export const MOLECULAR_WEIGHTS = {
    LIPID: 850,
    PROTEIN: 135,
    CARBOHYDRATE: 162,
};

// =============================================================================
// Catalyst Data — NEW for AGRITONIC
// =============================================================================
export const CATALYST_TYPES = {
    NONE: 'Tanpa Katalis',
    NA2CO3: 'Na₂CO₃ (Sodium Carbonate)',
    K2CO3: 'K₂CO₃ (Potassium Carbonate)',
    NIMO: 'NiMo/Al₂O₃ (Heterogeneous)',
    ZRO2: 'ZrO₂ (Zirconia)',
} as const;

export type CatalystType = typeof CATALYST_TYPES[keyof typeof CATALYST_TYPES];

export interface CatalystProperties {
    yieldBoost: number;      // % peningkatan bio-oil yield
    hhvBoost: number;        // MJ/kg peningkatan HHV
    costPerTonFeedstock: number; // Rp per ton feedstock
    optimalTemp: number;     // °C optimal temperature
    description: string;
    reference: string;
}

export const CATALYST_DATA: Record<CatalystType, CatalystProperties> = {
    [CATALYST_TYPES.NONE]: {
        yieldBoost: 0,
        hhvBoost: 0,
        costPerTonFeedstock: 0,
        optimalTemp: 320,
        description: 'Tanpa katalis — reaksi HTL murni',
        reference: '-',
    },
    [CATALYST_TYPES.NA2CO3]: {
        yieldBoost: 8.5,
        hhvBoost: 2.5,
        costPerTonFeedstock: 450_000,
        optimalTemp: 300,
        description: 'Katalis alkali homogen, meningkatkan bio-oil yield melalui depolimerisasi selulosa',
        reference: 'Yin et al. (2010), Bioresource Technology',
    },
    [CATALYST_TYPES.K2CO3]: {
        yieldBoost: 12.0,
        hhvBoost: 3.2,
        costPerTonFeedstock: 520_000,
        optimalTemp: 310,
        description: 'Katalis alkali dengan efektivitas lebih tinggi dibanding Na₂CO₃ pada biomassa basah',
        reference: 'Shakya et al. (2015), Renewable Energy',
    },
    [CATALYST_TYPES.NIMO]: {
        yieldBoost: 15.0,
        hhvBoost: 5.0,
        costPerTonFeedstock: 1_200_000,
        optimalTemp: 350,
        description: 'Katalis heterogen bimetalik, sangat efektif untuk hydrodeoxygenation (HDO)',
        reference: 'Cheng et al. (2017), Applied Catalysis B',
    },
    [CATALYST_TYPES.ZRO2]: {
        yieldBoost: 7.0,
        hhvBoost: 2.0,
        costPerTonFeedstock: 680_000,
        optimalTemp: 330,
        description: 'Katalis oksida logam tahan korosi, cocok untuk subcritical water',
        reference: 'Yeh et al. (2013), Fuel',
    },
};

// Economic Constants (IDR)
export const ECONOMIC_DEFAULTS = {
    CAPEX_ISBL_REF: 45_000_000_000,
    ISBL_REF_CAPACITY: 10,
    SCALING_FACTOR: 0.6,
    LANG_FACTORS: {
        INSTALLATION: 0.20,
        CONTROLS: 0.10,
        CIVIL: 0.15,
        ENGINEERING: 0.15,
    },
    OPEX_FIXED_PERCENT: 0.05,
    LABOR_COST_PER_YEAR: 1_200_000_000,
    ELECTRICITY_COST_KWH: 1444,
    WATER_COST_M3: 6000,
    BIO_OIL_PRICE_LITER: 13500,
    HSD_PRICE_LITER: 14500,
    INTEREST_RATE: 0.08,
    TAX_RATE: 0.22,
};

// Feedstock Prices (Rp/kg)
export const FEEDSTOCK_PRICE: Record<FeedstockType, number> = {
    [FEEDSTOCK_TYPES.CHICKEN]: 100,
    [FEEDSTOCK_TYPES.COW]: 3500,
};

// Environmental / LCA Constants
export const ENVIRONMENTAL = {
    COAL_EMISSION_FACTOR: 94.6,
    HTL_REDUCTION_FACTOR: 0.3,
    BIO_OIL_HHV: 32.5,
};

// =============================================================================
// Transport/Distribution Constants — NEW for AGRITONIC
// =============================================================================
export const TRANSPORT_CONSTANTS = {
    SOLAR_INDUSTRI_PRICE: 22_800,   // Rp/liter (B40, Pertamina 2025)
    TRUCK_FUEL_CONSUMPTION: 4,       // km/liter (CDD 8-10 ton)
    TRUCK_CAPACITY_CDD: 8,           // ton per trip (Colt Diesel Double)
    TRUCK_CAPACITY_FUSO: 15,         // ton per trip (Fuso 3 sumbu)
    DRIVER_WAGE_PER_TRIP: 350_000,   // Rp per trip
    TOLL_COST_PER_KM: 1_500,         // Rp/km (estimasi Jabar)
    MAINTENANCE_PER_KM: 2_500,       // Rp/km (BOK truk)
    OPERATING_DAYS: 300,             // hari operasional per tahun
};
