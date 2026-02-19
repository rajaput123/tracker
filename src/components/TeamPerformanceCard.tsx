import { calculateMetrics } from "../utils/calculations";

interface TeamPerformanceCardProps {
  className?: string;
  config: {
    target: number;
    completed: number;
    startDate: string;
    endDate: string;
  };
}

export default function TeamPerformanceCard({ className = "", config }: TeamPerformanceCardProps) {
  const metrics = calculateMetrics(
    config.target,
    config.completed,
    new Date(config.startDate),
    new Date(config.endDate)
  );

  return (
    <div className={`relative border border-[var(--color-neon-cyan)]/30 rounded-3xl p-6 bg-[#0a0a0f] mx-4 overflow-hidden h-full flex flex-col ${className}`}>
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-neon-cyan)] to-transparent opacity-50"></div>

      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-cyan-400 rounded-xl flex items-center justify-center">
            <span className="w-8 h-8 bg-black rounded-lg"></span>
          </div>
          <h2 className="text-5xl font-display font-bold tracking-widest text-gray-100 uppercase italic font-black">TEAM PERFORMANCE</h2>
        </div>
        <div className="text-3xl font-mono text-blue-200/50 tracking-widest">
          01<span className="text-gray-400">/05</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
        {/* Left Column (Main Stats) */}
        <div className="col-span-8 flex flex-col gap-8 h-full">
          <div className="grid grid-cols-2 gap-8 h-[45%]">
            {/* Target Box */}
            <div className="glass-panel p-6 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="text-gray-200 font-mono text-xl tracking-[0.2em] mb-2 uppercase font-black italic">Target</div>
              <div className="text-[6.5rem] leading-none font-display font-black text-[var(--color-neon-orange)]">
                {config.target}
              </div>
              <div className="text-orange-400/50 font-mono text-xs mt-1 uppercase tracking-[0.3em] font-black">modules</div>
            </div>

            {/* Completed Box */}
            <div className="glass-panel p-6 flex flex-col items-center justify-center">
              <div className="text-gray-200 font-mono text-xl tracking-[0.2em] mb-2 uppercase font-black italic">Completed</div>
              <div className="text-[6.5rem] leading-none font-display font-black text-[var(--color-neon-cyan)]">
                {config.completed}
              </div>
              <div className="text-cyan-400/50 font-mono text-xs mt-1 uppercase tracking-[0.3em] font-black">modules</div>
            </div>
          </div>

          {/* Required Run Rate Box */}
          <div className="p-8 mt-auto h-[45%] rounded-3xl border-2 border-[var(--color-neon-red)]/30 relative flex flex-col justify-center bg-black/20">
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-[var(--color-neon-pink)] font-mono text-2xl tracking-[0.4em] mb-2 uppercase font-black italic">Required Run Rate</div>
              <div className="text-[7.5rem] leading-none font-display font-black text-[var(--color-neon-red)]">
                {metrics.requiredRR}
              </div>
              <div className="text-[var(--color-neon-cyan)]/70 font-mono text-lg tracking-widest mt-2 font-black uppercase">modules / day to win</div>
            </div>
          </div>
        </div>

        {/* Right Column (List Stats) */}
        <div className="col-span-4 flex flex-col gap-4 h-full">
          <div className="glass-panel p-4 flex flex-col justify-center flex-1 border-l-8 border-l-[var(--color-neon-orange)] relative overflow-hidden">
            <div className="flex justify-between items-end">
              <div className="text-gray-300 font-mono text-lg tracking-widest uppercase mb-1 font-bold">Days Left</div>
              <div className="text-5xl font-display font-bold text-[var(--color-neon-orange)]">{metrics.daysLeft}</div>
            </div>
          </div>

          <div className="glass-panel p-4 flex flex-col justify-center flex-1 border-l-8 border-l-[var(--color-neon-cyan)] relative overflow-hidden">
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-[80px] font-display font-bold opacity-5 select-none tracking-tighter">RR</div>
            <div className="flex justify-between items-end relative z-10">
              <div className="text-gray-300 font-mono text-lg tracking-widest uppercase mb-1 font-bold">Current RR</div>
              <div className="text-5xl font-display font-bold text-[var(--color-neon-cyan)]">{metrics.currentRR}</div>
            </div>
          </div>

          <div className="glass-panel p-4 flex flex-col justify-center flex-1 border-l-8 border-l-[var(--color-neon-red)] relative overflow-hidden">
            <div className="flex justify-between items-end">
              <div className="text-gray-300 font-mono text-lg tracking-widest uppercase mb-1 font-bold">Remaining</div>
              <div className="text-5xl font-display font-bold text-[var(--color-neon-red)]">{metrics.remaining}</div>
            </div>
          </div>

          <div className="flex justify-end mt-2">
            <div className="text-[var(--color-neon-orange)] text-3xl font-bold font-display tracking-widest flex items-center gap-3">
              <span className="w-4 h-4 bg-[var(--color-neon-orange)] rounded-full animate-bounce"></span>
              PUSH
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

