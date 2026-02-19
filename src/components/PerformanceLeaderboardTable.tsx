import { Trophy } from "lucide-react";

interface Developer {
    rank: number;
    name: string;
    modules: number[];
    completion: number; // percentage
    performanceScore: number;
    subModules?: number;
}

interface PerformanceLeaderboardTableProps {
    developers: Developer[];
    type: "frontend" | "backend";
    className?: string;
}

export default function PerformanceLeaderboardTable({
    developers,
    type,
    className = ""
}: PerformanceLeaderboardTableProps) {
    // Score display removed — table shows rank, developer, modules and APIs only.

    return (
        <div className={`bg-gray-900/50 border border-white/10 rounded-xl overflow-hidden ${className}`}>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-black/30 border-b border-white/10">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">Rank</th>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">Developer</th>
                            {type === 'frontend' ? (
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-pink-400 bg-pink-500/10">Modules ⭐</th>
                            ) : (
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">Modules</th>
                            )}
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-purple-300 bg-purple-500/20 border-l border-r border-purple-500/30">Sub Modules ⭐</th>
                            {type === 'backend' && (
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10">APIs ⭐</th>
                            )}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {developers.map((dev) => (
                            <tr
                                key={dev.rank}
                                className={`transition-colors ${dev.rank === 1
                                    ? "bg-gradient-to-r from-yellow-500/20 via-yellow-500/10 to-transparent border-l-4 border-yellow-400 hover:from-yellow-500/30 hover:via-yellow-500/15"
                                    : "hover:bg-white/5"
                                    }`}
                            >
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        {dev.rank === 1 ? (
                                            <div className="flex items-center gap-2">
                                                <Trophy className="w-5 h-5 text-yellow-400" />
                                                <span className="text-lg font-bold text-yellow-400">
                                                    #{dev.rank}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className={`text-lg font-bold ${dev.rank === 2 ? "text-gray-300" :
                                                dev.rank === 3 ? "text-orange-400" :
                                                    "text-gray-500"
                                                }`}>
                                                #{dev.rank}
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <div className={`text-sm font-semibold ${dev.rank === 1 ? "text-yellow-300 font-bold" : "text-white"}`}>
                                                {dev.name}
                                            </div>
                                            {dev.rank === 1 && (
                                                <span className="px-2 py-0.5 bg-yellow-500/20 border border-yellow-400/40 rounded-full text-[10px] font-bold text-yellow-300 uppercase">
                                                    Top Performer
                                                </span>
                                            )}
                                            {(dev as any).platform && (
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${(dev as any).platform === 'web'
                                                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                                    : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                    }`}>
                                                    {(dev as any).platform}
                                                </span>
                                            )}
                                        </div>
                                        {(dev as any).applicationName && (
                                            <div className="text-xs text-cyan-400 font-mono">
                                                App: {(dev as any).applicationName}
                                            </div>
                                        )}
                                        {(dev as any).type && (
                                            <div className="text-xs text-gray-500 mt-0.5">
                                                Type: {(dev as any).type === 'frontend' ? 'Frontend' : 'Backend'}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className={`px-6 py-4 whitespace-nowrap ${type === 'frontend' ? 'bg-pink-500/5 border-l border-r border-pink-500/20' : ''}`}>
                                    <div className="flex items-center gap-2">
                                        <div className={`${type === 'frontend' ? 'text-lg' : 'text-sm'} font-mono font-bold ${type === 'frontend'
                                            ? "text-pink-300"
                                            : "text-cyan-400"
                                            }`}>
                                            {(dev as any).modulesCompleted || 0}
                                        </div>
                                        {type === 'frontend' && (dev as any).modulesCompleted > 0 && (
                                            <span className="text-xs text-pink-400">⭐</span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap bg-purple-500/10 border-l border-r border-purple-500/30">
                                    <div className="flex items-center gap-2">
                                        <div className="text-lg font-bold font-mono text-purple-200">
                                            {(dev as any).subModules || 0}
                                        </div>
                                    </div>
                                </td>
                                {type === 'backend' && (
                                    <td className="px-6 py-4 whitespace-nowrap bg-blue-500/5 border-l border-r border-blue-500/20">
                                        <div className="flex items-center gap-2">
                                            <div className={`text-lg font-bold font-mono ${(dev as any).apis > 0
                                                ? "text-blue-300"
                                                : "text-gray-500"
                                                }`}>
                                                {(dev as any).apis || 0}
                                            </div>
                                            {(dev as any).apis > 0 && (
                                                <span className="text-xs text-blue-400">⭐</span>
                                            )}
                                        </div>
                                    </td>
                                )}
                                {/* Score removed */}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

