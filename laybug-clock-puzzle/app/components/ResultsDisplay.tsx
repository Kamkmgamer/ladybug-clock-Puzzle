"use client";

import { clsx } from "clsx";
import { motion } from "framer-motion";

interface ResultsDisplayProps {
  results: Record<number, number> | null;
  totalSimulations: number;
}

export default function ResultsDisplay({
  results,
  totalSimulations,
}: ResultsDisplayProps) {
  if (!results) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center border border-zinc-800 border-dashed rounded-lg bg-zinc-950/30 text-zinc-600 font-mono text-sm">
        WAITING_FOR_DATA_INPUT...
      </div>
    );
  }

  const sortedResults = Object.entries(results).sort(
    (a, b) => parseInt(a[0]) - parseInt(b[0]),
  );
  const targetProb = results[6] / totalSimulations;

  return (
    <div className="w-full space-y-8">
      {/* Primary Metric */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-zinc-950 border border-cyan-900/30 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-cyan-950/10 to-transparent pointer-events-none" />
          <h3 className="text-zinc-400 font-mono text-xs uppercase tracking-widest mb-2">
            Target_Probability (Idx: 6)
          </h3>
          <div className="text-4xl md:text-5xl font-mono font-bold text-white flex items-baseline gap-2">
            <span className="text-cyan-400">{targetProb.toFixed(4)}</span>
            <span className="text-lg text-zinc-600">/ 1.0000</span>
          </div>
          <div className="mt-2 text-xs font-mono text-zinc-500">
            Theoretical:{" "}
            <span className="text-emerald-500">{(1 / 11).toFixed(4)}</span> |
            Deviation:{" "}
            <span
              className={
                Math.abs(targetProb - 1 / 11) < 0.001
                  ? "text-emerald-500"
                  : "text-amber-500"
              }
            >
              {Math.abs(targetProb - 1 / 11).toFixed(6)}
            </span>
          </div>
        </div>

        <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col justify-center">
          <h3 className="text-zinc-400 font-mono text-xs uppercase tracking-widest mb-2">
            Total_Samples
          </h3>
          <div className="text-3xl font-mono text-white">
            {totalSimulations.toLocaleString()}
          </div>
          <div className="text-xs text-zinc-600 font-mono mt-1">
            STATUS: COMPLETED
          </div>
        </div>
      </div>

      {/* Distribution Chart */}
      <div className="p-6 border border-zinc-800 bg-zinc-950/50 rounded-lg">
        <h3 className="text-zinc-400 font-mono text-xs uppercase tracking-widest mb-6">
          Distribution_Analysis
        </h3>
        <div className="space-y-3">
          {sortedResults.map(([num, count]) => {
            const prob = count / totalSimulations;
            const percentage = (prob * 100).toFixed(2);
            const isTarget = num === "6";

            return (
              <div
                key={num}
                className="grid grid-cols-[30px_1fr_80px] gap-4 items-center group"
              >
                <div
                  className={clsx(
                    "font-mono text-sm font-bold text-center",
                    isTarget ? "text-cyan-400" : "text-zinc-500",
                  )}
                >
                  {num}
                </div>
                <div className="h-8 bg-zinc-900/50 rounded-sm relative overflow-hidden">
                  {/* Background Grid Lines within bar */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, transparent 95%, #333 95%)",
                      backgroundSize: "10% 100%",
                    }}
                  ></div>

                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(prob / 0.1) * 100}%` }} // Scale roughly to max expected ~9%
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={clsx(
                      "h-full relative",
                      isTarget
                        ? "bg-cyan-500/80"
                        : "bg-zinc-700/50 group-hover:bg-zinc-600/50",
                    )}
                  >
                    {isTarget && (
                      <div className="absolute right-0 top-0 bottom-0 w-px bg-cyan-200/50 shadow-[0_0_10px_rgba(0,240,255,1)]" />
                    )}
                  </motion.div>
                </div>
                <div
                  className={clsx(
                    "font-mono text-xs text-right",
                    isTarget ? "text-cyan-400" : "text-zinc-500",
                  )}
                >
                  {percentage}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
