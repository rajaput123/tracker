import { BarChart3 } from "lucide-react";

interface ModuleStatusCardProps {
    className?: string;
    modules: any[];
}

export default function ModuleStatusCard({ className = "", modules }: ModuleStatusCardProps) {
    // Get top 6 modules by submodule count or completion
    const moduleStats = modules.map(m => {
        const total = m.subModules?.length || 0;
        const completed = m.subModules?.filter((s: any) => s.completion === "100" || s.completion === "100%").length || 0;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { name: m.module, progress, total };
    }).slice(0, 6);

    return (
        <div className={`relative border border-emerald-500/30 rounded-3xl p-6 bg-[#0a0a0f] mx-4 overflow-hidden flex flex-col h-full ${className}`}>
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>

            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500 flex items-center justify-center rounded-lg">
                        <BarChart3 className="text-white w-8 h-8" />
                    </div>
                    <h2 className="text-5xl font-display font-bold tracking-widest text-white uppercase">Module Breakdown</h2>
                </div>
                <div className="text-2xl font-mono text-emerald-200/50 tracking-widest">
                    03<span className="text-gray-400">/05</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6 flex-grow">
                {moduleStats.map((stat, idx) => (
                    <div key={idx} className="glass-panel p-6 flex flex-col justify-between items-center text-center">
                        <div className="w-full">
                            <h3 className="text-2xl font-bold text-gray-200 mb-6 truncate uppercase tracking-tight">{stat.name}</h3>
                            <div className="relative w-40 h-40 mx-auto mb-4">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="transparent"
                                        className="text-gray-800"
                                    />
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="transparent"
                                        strokeDasharray={364.4}
                                        strokeDashoffset={364.4 - (364.4 * stat.progress) / 100}
                                        className="text-emerald-500 transition-all duration-1000"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-display font-bold text-emerald-400">{stat.progress}%</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-sm text-gray-400 font-bold uppercase tracking-widest">
                            {stat.total} Sub-Modules
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
