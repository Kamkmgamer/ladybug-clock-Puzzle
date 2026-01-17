"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

interface SimulationRunnerProps {
  onRun: (count: number) => void;
  isRunning: boolean;
}

export default function SimulationRunner({
  onRun,
  isRunning,
}: SimulationRunnerProps) {
  const [count, setCount] = useState<number>(100000);

  const handleRun = () => {
    onRun(count);
  };

  return (
    <div className="w-full max-w-md p-6 border border-zinc-800 bg-zinc-950/50 backdrop-blur-sm rounded-lg relative overflow-hidden group">
      {/* Decorative Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-500" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-500" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500" />

      <h2 className="text-xl font-display font-bold text-white mb-6 tracking-wide flex items-center gap-2">
        <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
        SIMULATION_CONTROLS
      </h2>

      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <label
              htmlFor="sim-count"
              className="text-sm font-mono text-zinc-400 uppercase tracking-widest"
            >
              Iteration_Count
            </label>
            <span className="text-xs text-zinc-600 font-mono">MAX: 100k</span>
          </div>
          <div className="relative">
            <input
              id="sim-count"
              type="number"
              min="1"
              max="100000"
              value={count}
              onChange={(e) =>
                setCount(
                  Math.min(100000, Math.max(1, parseInt(e.target.value) || 0)),
                )
              }
              className="w-full bg-black/50 border border-zinc-700 text-cyan-400 font-mono text-lg py-3 px-4 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
          <input
            type="range"
            min="100"
            max="100000"
            step="100"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400"
          />
        </div>

        <button
          onClick={handleRun}
          disabled={isRunning}
          className="w-full bg-cyan-950/30 border border-cyan-900/50 hover:bg-cyan-900/50 hover:border-cyan-500 text-cyan-400 font-mono font-bold py-4 px-6 flex items-center justify-center gap-3 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <>
              <RotateCcw className="w-5 h-5 animate-spin" />
              <span>PROCESSING_DATA...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              <span>INITIATE_SEQUENCE</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
