import { create } from 'zustand';

export interface DataPoint {
  time: number;
  real: number;
  twin: number;
  error: number;
}

interface SimulationState {
  realLevel: number;
  twinLevel: number;
  inflow: number;
  outflow: number;
  noiseIntensity: number;
  leakMode: boolean;
  simulationRunning: boolean;
  simulationSpeed: number; // Ticks per second
  history: DataPoint[];
  
  // Actions
  startSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
  setInflow: (val: number) => void;
  setOutflow: (val: number) => void;
  setNoiseIntensity: (val: number) => void;
  setSimulationSpeed: (val: number) => void;
  toggleLeakMode: () => void;
  engineTick: () => void;
}

export const useSimulationStore = create<SimulationState>((set, get) => ({
  realLevel: 50,
  twinLevel: 50,
  inflow: 5,
  outflow: 5,
  noiseIntensity: 2,
  leakMode: false,
  simulationRunning: false,
  simulationSpeed: 1,
  history: [{ time: 0, real: 50, twin: 50, error: 0 }],

  startSimulation: () => set({ simulationRunning: true }),
  pauseSimulation: () => set({ simulationRunning: false }),
  resetSimulation: () => set({
    realLevel: 50,
    twinLevel: 50,
    inflow: 5,
    outflow: 5,
    noiseIntensity: 2,
    leakMode: false,
    simulationRunning: false,
    history: [{ time: 0, real: 50, twin: 50, error: 0 }]
  }),
  
  setInflow: (val) => set({ inflow: val }),
  setOutflow: (val) => set({ outflow: val }),
  setNoiseIntensity: (val) => set({ noiseIntensity: val }),
  setSimulationSpeed: (val) => set({ simulationSpeed: val }),
  toggleLeakMode: () => set((state) => ({ leakMode: !state.leakMode })),

  engineTick: () => {
    const state = get();
    if (!state.simulationRunning) return;

    const noise = (Math.random() * 2 - 1) * state.noiseIntensity;
    const leak = state.leakMode ? 5 : 0;

    let newReal = state.realLevel + state.inflow - state.outflow + noise - leak;
    let newTwin = state.twinLevel + state.inflow - state.outflow;

    // Clamp between 0 and 100
    newReal = Math.max(0, Math.min(100, newReal));
    newTwin = Math.max(0, Math.min(100, newTwin));

    const newError = newReal - newTwin;
    const newTime = state.history.length > 0 ? state.history[state.history.length - 1].time + 1 : 1;

    const newPoint = {
      time: newTime,
      real: newReal,
      twin: newTwin,
      error: newError
    };

    // Keep last 30 points
    const newHistory = [...state.history, newPoint].slice(-30);

    set({
      realLevel: newReal,
      twinLevel: newTwin,
      history: newHistory
    });
  }
}));
