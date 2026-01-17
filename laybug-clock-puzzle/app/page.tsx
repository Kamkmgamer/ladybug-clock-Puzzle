"use client";

import { useState } from "react";
import SimulationRunner from "./components/SimulationRunner";
import ResultsDisplay from "./components/ResultsDisplay";
import { runBatchSimulation } from "./lib/simulation";

export default function Home() {
  const [results, setResults] = useState<Record<number, number> | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [totalSimulations, setTotalSimulations] = useState(0);

  const handleRunSimulation = async (count: number) => {
    setIsRunning(true);
    setTimeout(() => {
      const start = performance.now();
      const data = runBatchSimulation(count);
      const end = performance.now();
      console.log(`Simulation took ${end - start}ms`);

      setResults(data);
      setTotalSimulations(count);
      setIsRunning(false);
    }, 100);
  };

  return (
    <main className="min-h-screen p-4 md:p-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-zinc-900/20 to-black" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 items-start">
        {/* Sidebar / Controls */}
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tighter">
              CHRONOS
              <br />
              <span className="text-cyan-500">LADYBUG</span>
            </h1>
            <p className="text-zinc-500 text-sm font-mono leading-relaxed">
              PUZZLE_ID: LADYBUG_CLOCK_12
              <br />
              OBJECTIVE: DETERMINE_PROB_TARGET_6
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-8">
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
              A ladybug lands on 12. Every second she moves to a neighbor
              randomly. Numbers are colored red upon touch. If the simulation
              continues until ALL numbers are colored, what is the probability
              the LAST one colored is 6?
            </p>
          </div>

          <SimulationRunner onRun={handleRunSimulation} isRunning={isRunning} />

          <div className="pt-8 text-xs text-zinc-700 font-mono">
            SYSTEM_VERSION: 1.0.0
            <br />
            BUILD: PRODUCTION
            <br />
            CREDIT:{" "}
            <a
              href="https://www.instagram.com/3blue1brown/"
              target="_blank"
              className="text-zinc-600 hover:text-cyan-500 transition-colors underline decoration-zinc-800"
            >
              3BLUE1BROWN
            </a>
            <br />
            DEV:{" "}
            <a
              href="https://linkedin.com/in/kamkm-gamer/"
              target="_blank"
              className="text-zinc-600 hover:text-cyan-500 transition-colors underline decoration-zinc-800"
            >
              KAMKM_GAMER
            </a>
          </div>
        </div>

        {/* Main Content / Results */}
        <div className="min-h-[500px]">
          <ResultsDisplay
            results={results}
            totalSimulations={totalSimulations}
          />
        </div>
      </div>
    </main>
  );
}
