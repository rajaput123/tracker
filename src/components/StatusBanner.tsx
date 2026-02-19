import { Calendar, Flame, Target } from "lucide-react";
import { calculateMetrics } from "../utils/calculations";

interface StatusBannerProps {
  config: {
    target: number;
    completed: number;
    startDate: string;
    endDate: string;
  };
}

export default function StatusBanner({ config }: StatusBannerProps) {
  const metrics = calculateMetrics(
    config.target,
    config.completed,
    new Date(config.startDate),
    new Date(config.endDate)
  );

  const items = [
    { icon: Calendar, text: `${metrics.daysLeft} days remaining in sprint`, color: "text-[#00f0ff]" },
    { icon: Flame, text: "5-day streak of daily milestones", color: "text-[#ffae00]" },
    { icon: Target, text: `Target: ${config.target} modules by ${new Date(config.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`, color: "text-[#ff2a2a]" }
  ];

  // Doubling items for seamless infinite scroll
  const scrollingItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#050505] border-t-2 border-[var(--color-neon-cyan)]/30 py-4 z-40 overflow-hidden shrink-0">
      <div className="relative flex items-center overflow-hidden">
        <div className="animate-[ticker_30s_linear_infinite] flex whitespace-nowrap gap-16 items-center px-8">
          {scrollingItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 group">
              <div className={`p-1.5 rounded-lg bg-gray-900/50 border border-white/5`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <span className="text-base font-bold tracking-[0.25em] uppercase text-gray-100 flex items-center gap-2">
                {item.text}
                <span className="w-2 h-2 bg-gray-700 rounded-full mx-4"></span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative accent lines */}
      <div className="absolute top-0 left-0 w-32 h-[2px] bg-[var(--color-neon-cyan)] animate-pulse"></div>
      <div className="absolute top-0 right-0 w-32 h-[2px] bg-[var(--color-neon-cyan)] animate-pulse"></div>
    </div>
  );
}
