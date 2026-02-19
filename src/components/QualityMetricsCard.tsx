import { Activity, Code, Server } from "lucide-react";
import { getProjectStats } from "../utils/calculations";

interface QualityMetricsCardProps {
    className?: string;
    modules: any[];
    config?: {
        apisCompleted: number;
        apisTotal: number;
    };
}

export default function QualityMetricsCard({ className = "", modules, config }: QualityMetricsCardProps) {
    const stats = getProjectStats(modules);
    const displayApisCompleted = config?.apisCompleted ?? 0;
    const displayApisTotal = config?.apisTotal ?? stats.apiCount;



    return (
        <div className={`relative border border-[var(--color-neon-orange)]/30 rounded-3xl p-6 bg-[#0a0a0f] mx-4 overflow-hidden flex flex-col h-full ${className}`}>
            {/* Top Gradient Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-neon-orange)] to-transparent opacity-50"></div>

            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-orange-500 flex items-center justify-center rounded-xl">
                        <Activity className="text-white w-8 h-8" />
                    </div>
                    <h2 className="text-5xl font-display font-bold tracking-widest text-white uppercase italic font-black">Quality Metrics</h2>
                </div>
                <div className="text-2xl font-mono text-orange-200/50 tracking-widest">
                    02<span className="text-gray-400">/05</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 flex-grow">
                {/* APIs Box */}
                <div className="glass-panel p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-neon-red)]/10 rounded-bl-full"></div>
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-red-400 font-mono text-xl tracking-widest uppercase font-black italic">APIs Completed</span>
                            <Server className="text-[var(--color-neon-red)] w-8 h-8" />
                        </div>
                        <div className="text-[7rem] leading-none font-display font-black text-[var(--color-neon-red)]">
                            {displayApisCompleted}
                        </div>
                    </div>
                    <div>
                        <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden border border-white/5">
                            <div className="h-full bg-[var(--color-neon-red)]" style={{ width: `${Math.min(100, (displayApisCompleted / (displayApisTotal || 1)) * 100)}%` }}></div>
                        </div>
                        <div className="flex justify-between mt-2 text-gray-200 font-mono text-xl font-black italic">
                            <span>Total: {displayApisTotal}</span>
                            <span className="text-[var(--color-neon-red)] uppercase">Active</span>
                        </div>
                    </div>
                </div>

                {/* Coverage Box */}
                <div className="glass-panel p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-neon-cyan)]/10 rounded-bl-full"></div>
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-cyan-400 font-mono text-xl tracking-widest uppercase font-black italic">Readiness</span>
                            <Code className="text-[var(--color-neon-cyan)] w-8 h-8" />
                        </div>
                        <div className="text-[7rem] leading-none font-display font-black text-[var(--color-neon-cyan)] flex items-baseline">
                            {stats.coverage}<span className="text-4xl ml-2 text-gray-500">%</span>
                        </div>
                    </div>
                    <div>
                        <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden border border-white/5">
                            <div className="h-full bg-[var(--color-neon-cyan)]" style={{ width: `${stats.coverage}%` }}></div>
                        </div>
                        <div className="flex justify-between mt-2 text-gray-200 font-mono text-xl font-black italic">
                            <span>Target: 100%</span>
                            <span className="text-[var(--color-neon-cyan)] uppercase">In Progress</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

