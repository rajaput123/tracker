interface ProjectCompletionProps {
    config: {
        target: number;
        completed: number;
    };
    className?: string;
}

export default function ProjectCompletion({ config, className = "" }: ProjectCompletionProps) {
    const percentage = Math.round((config.completed / config.target) * 100);

    return (
        <div className={`w-full max-w-[95%] mx-auto px-12 mb-6 ${className}`}>
            <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-[0.4em]">Overall Project Completion</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-display font-black text-[var(--color-neon-cyan)]">{percentage}</span>
                        <span className="text-sm font-bold text-cyan-500/50">%</span>
                    </div>
                </div>

                <div className="h-5 bg-gray-900/50 rounded-full overflow-hidden border border-white/10 relative p-[3px]">
                    <div
                        className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${percentage}%` }}
                    />
                    {/* Scanning effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent w-full h-full animate-[scan_2s_linear_infinite]" />
                </div>
            </div>
        </div>
    );
}
