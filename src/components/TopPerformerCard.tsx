import { Trophy } from "lucide-react";

interface TopPerformerCardProps {
    developer: {
        name: string;
        applicationName?: string;
        modules: number; // modules completed count
        moduleNumbers?: number[]; // array of module numbers
        completed: number; // modules completed (frontend) or APIs (backend)
        apis?: number; // APIs created (backend only)
        platform?: 'web' | 'mobile'; // frontend platform
        onTimeDelivery: number; // percentage
        performanceScore: number; // 0-100
        badge: "Top Performer" | "Consistent Contributor" | "Rising Star";
    };
    type: "frontend" | "backend";
    className?: string;
}

export default function TopPerformerCard({ developer, type, className = "" }: TopPerformerCardProps) {
    const getBadgeColor = (badge: string) => {
        switch (badge) {
            case "Top Performer":
                return "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/40 text-yellow-400";
            case "Consistent Contributor":
                return "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/40 text-green-400";
            case "Rising Star":
                return "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/40 text-blue-400";
            default:
                return "bg-gray-500/20 border-gray-500/40 text-gray-400";
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-400";
        if (score >= 60) return "text-yellow-400";
        return "text-red-400";
    };

    const getProgressColor = (score: number) => {
        if (score >= 80) return "bg-green-500";
        if (score >= 60) return "bg-yellow-500";
        return "bg-red-500";
    };

    return (
        <div className={`bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-white/10 rounded-2xl p-6 ${className}`}>
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                        <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-2xl font-bold text-white">{developer.name}</h3>
                            {developer.platform && (
                                <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${developer.platform === 'web'
                                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                        : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                    }`}>
                                    {developer.platform}
                                </span>
                            )}
                        </div>
                        {developer.applicationName && (
                            <div className="text-xs text-cyan-400 font-mono mb-1">
                                {developer.applicationName}
                            </div>
                        )}
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getBadgeColor(developer.badge)}`}>
                            {developer.badge}
                        </span>
                    </div>
                </div>
            </div>

            <div className={`grid ${type === "backend" ? "grid-cols-4" : "grid-cols-3"} gap-4 mb-6`}>
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Modules Completed</div>
                    <div className="text-3xl font-bold text-cyan-400">{developer.modules}</div>
                </div>
                {type === "backend" && developer.apis !== undefined && (
                    <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">APIs Created</div>
                        <div className="text-3xl font-bold text-blue-400">{developer.apis}</div>
                    </div>
                )}
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        {type === "frontend" ? "Total Modules" : "Work Items"}
                    </div>
                    <div className="text-3xl font-bold text-pink-400">{developer.completed}</div>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">On-Time</div>
                    <div className="text-3xl font-bold text-green-400">{developer.onTimeDelivery}%</div>
                </div>
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Performance Score</span>
                    <span className={`font-bold ${getScoreColor(developer.performanceScore)}`}>
                        {developer.performanceScore}/100
                    </span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <div
                        className={`h-full ${getProgressColor(developer.performanceScore)} transition-all duration-500`}
                        style={{ width: `${developer.performanceScore}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
