
"use client";

import { useState } from "react";
import { useSimulationStore } from "@/lib/store";
import { FEEDSTOCK_TYPES, CATALYST_TYPES } from "@/lib/simulation/constants";
import { Play, RotateCcw, Download } from "lucide-react";
import { exportSimulationData } from "@/lib/export";

export function ControlPanel() {
    const {
        feedstockType, temperature, pressure, retentionTime, feedstockMass, isSimulating,
        catalystType, includeTransportCost,
        setFeedstockType, setParams, setCatalystType, toggleTransportCost, runSimulation, simulationData
    } = useSimulationStore();

    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Toggle */}
            <div className="border-b bg-white p-4 lg:hidden">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700"
                >
                    <span>{isOpen ? 'Hide Parameters' : 'Tune Parameters'}</span>
                    <Play className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>
            </div>

            {/* Panel Content */}
            <div className={`${isOpen ? 'flex' : 'hidden'} h-full w-full flex-col gap-6 overflow-y-auto border-r bg-white p-6 shadow-sm lg:flex lg:w-80`}>
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="mb-1 text-lg font-bold text-gray-900">Input Parameters</h2>
                        <p className="text-xs text-gray-500">Configure simulation variables</p>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="rounded-md p-1 hover:bg-gray-100 lg:hidden">
                        <RotateCcw className="h-4 w-4 rotate-45" />
                    </button>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800">1. Feedstock</h3>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Type</label>
                        <select
                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-emerald-500 focus:outline-none"
                            value={feedstockType}
                            onChange={(e) => setFeedstockType(e.target.value as any)}
                        >
                            {Object.values(FEEDSTOCK_TYPES).map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Production Capacity</label>
                            <span className="text-sm font-bold text-emerald-600">{feedstockMass} ton/day</span>
                        </div>
                        <input
                            type="range" min="10" max="500" step="10"
                            value={feedstockMass}
                            onChange={(e) => setParams({ feedstockMass: Number(e.target.value) })}
                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-emerald-600"
                        />
                    </div>
                </div>

                {/* Operating Conditions */}
                <div className="space-y-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800">2. Operating Conditions</h3>

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Temperature</label>
                            <span className="text-sm font-bold text-emerald-600">{temperature}°C</span>
                        </div>
                        <input
                            type="range" min="250" max="1000" step="5"
                            value={temperature}
                            onChange={(e) => setParams({ temperature: Number(e.target.value) })}
                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-emerald-600"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Pressure</label>
                            <span className="text-sm font-bold text-emerald-600">{pressure} MPa</span>
                        </div>
                        <input
                            type="range" min="10" max="25" step="1"
                            value={pressure}
                            onChange={(e) => setParams({ pressure: Number(e.target.value) })}
                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-emerald-600"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Retention Time</label>
                            <span className="text-sm font-bold text-emerald-600">{retentionTime} min</span>
                        </div>
                        <input
                            type="range" min="15" max="120" step="5"
                            value={retentionTime}
                            onChange={(e) => setParams({ retentionTime: Number(e.target.value) })}
                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-emerald-600"
                        />
                    </div>
                </div>

                {/* Catalyst Selection */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800">3. Katalis</h3>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Jenis Katalis</label>
                        <select
                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-emerald-500 focus:outline-none"
                            value={catalystType}
                            onChange={(e) => setCatalystType(e.target.value as any)}
                        >
                            {Object.values(CATALYST_TYPES).map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Transport Cost Toggle */}
                <div className="space-y-2">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800">4. Distribusi</h3>
                    <div className="flex items-center justify-between rounded-lg border p-3 bg-gray-50">
                        <div>
                            <p className="text-sm font-medium">Include Transport Cost</p>
                            <p className="text-xs text-gray-500">Biaya distribusi ke pusat HTL</p>
                        </div>
                        <button
                            onClick={toggleTransportCost}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${includeTransportCost ? 'bg-emerald-600' : 'bg-gray-300'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${includeTransportCost ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-auto space-y-3 pt-6">
                    <button
                        onClick={() => {
                            runSimulation();
                            setIsOpen(false);
                        }}
                        disabled={isSimulating}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-emerald-700 disabled:bg-emerald-300"
                    >
                        {isSimulating ? (
                            <>Running...</>
                        ) : (
                            <>
                                <Play className="h-4 w-4" /> Run Simulation
                            </>
                        )}
                    </button>

                    <div className="h-px w-full bg-gray-200 my-2"></div>

                    <button
                        onClick={() => simulationData.length > 0 && exportSimulationData(simulationData)}
                        disabled={simulationData.length === 0}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-50"
                    >
                        <Download className="h-3 w-3" /> Export CSV
                    </button>

                    <button
                        onClick={() => setParams({ temperature: 300, pressure: 18, retentionTime: 120, feedstockMass: 50 })}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                    >
                        <RotateCcw className="h-3 w-3" /> Reset Defaults
                    </button>
                </div>
            </div>
        </>
    );
}
