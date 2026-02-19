import { Trophy } from "lucide-react";
import { getLeaderboard } from "../utils/calculations";

interface LeaderboardCardProps {
    className?: string;
    modules: any[];
    config?: {
        leaderboard?: Array<{ name: string; modules: number }>;
    };
}

export default function LeaderboardCard({ className = "", modules, config }: LeaderboardCardProps) {
    const calculatedLeaders = getLeaderboard(modules);

    // Prioritize config overrides if they exist
    const rawLeaders = config?.leaderboard || calculatedLeaders;

    // Helper to Title Case names (e.g., "shashank p" -> "Shashank P")
    const toTitleCase = (str: string) => {
        return str.toLowerCase().split(' ').map(word => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        }).join(' ');
    };

    const leaders = rawLeaders.map((player, idx) => {
        const titleName = toTitleCase(player.name);
        return {
            ...player,
            name: titleName,
            rank: idx + 1,
            avatar: titleName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
        };
    });

    return (
        <div className={`relative border border-[var(--color-neon-pink)]/30 rounded-3xl p-8 bg-[#0a0a0f] mx-4 overflow-hidden flex flex-col h-full ${className}`}>
            {/* Top Gradient Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-neon-pink)] to-transparent opacity-50"></div>

            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-pink-500 flex items-center justify-center rounded-lg">
                        <Trophy className="text-white w-10 h-10" />
                    </div>
                    <h2 className="text-6xl font-display font-bold tracking-widest text-gray-200 uppercase">Top Contributors</h2>
                </div>
                <div className="text-4xl font-mono text-pink-200/50 tracking-widest">
                    02<span className="text-gray-400">/06</span>
                </div>
            </div>

            <div className="flex flex-col gap-3 flex-grow justify-center">
                {leaders.map((leader, index) => (
                    <div key={index} className={`p-4 flex items-center justify-between group hover:bg-white/5 transition-colors flex-grow ${index < 3 ? 'glass-panel border border-white/5' : ''}`}>
                        <div className="flex items-center gap-8">
                            <div className={`text-6xl font-display font-bold w-16 ${index === 0 ? 'text-[var(--color-neon-orange)]' : index === 1 ? 'text-gray-200' : index === 2 ? 'text-[#cd7f32]' : 'text-[var(--color-neon-cyan)]'}`}>
                                #{leader.rank}
                            </div>
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-2xl border-2 border-white/10 text-gray-200">
                                {leader.avatar}
                            </div>
                            <div className="text-3xl font-sans font-bold text-gray-100">{leader.name}</div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-5xl font-display font-bold text-[var(--color-neon-cyan)]">{leader.modules}</span>
                            <span className="text-2xl text-gray-400 font-mono uppercase tracking-widest font-bold">Mods</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
