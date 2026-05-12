import { useEffect } from 'react';
import { useSimulationStore } from '../store/simulationStore';

export function useEngine() {
  const { simulationRunning, simulationSpeed, engineTick } = useSimulationStore();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (simulationRunning) {
      // We calculate interval time based on speed. 1 speed = 1 tick per second
      const delay = 1000 / simulationSpeed;
      interval = setInterval(() => {
        engineTick();
      }, delay);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [simulationRunning, simulationSpeed, engineTick]);
}
