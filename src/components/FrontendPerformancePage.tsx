import TopPerformerCard from "./TopPerformerCard";
import PerformanceLeaderboardTable from "./PerformanceLeaderboardTable";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface FrontendDeveloper {
    name: string;
    applicationName?: string;
    modules: number[];
    modulesCompleted: number;
    platform?: 'web' | 'mobile';
    onTimeDelivery: number;
    performanceScore: number;
}

interface FrontendPerformancePageProps {
    contributors: FrontendDeveloper[];
    className?: string;
}

export default function FrontendPerformancePage({ contributors, className = "" }: FrontendPerformancePageProps) {
    // Filter only web frontend contributors (mobile is shown separately)
    const frontendStats = contributors.filter(dev => dev.platform !== 'mobile') || [];

    const topPerformer = frontendStats[0] || {
        name: "No Data",
        modules: [],
        modulesCompleted: 0,
        onTimeDelivery: 0,
        performanceScore: 0
    };

    const leaderboardData = frontendStats.map((dev, idx) => ({
        rank: idx + 1,
        name: dev.name,
        applicationName: dev.applicationName,
        platform: dev.platform,
        modulesCompleted: dev.modulesCompleted,
        modules: dev.modules.sort((a, b) => a - b),
        completion: dev.onTimeDelivery,
        performanceScore: dev.performanceScore
    }));

    // Chart data
    const workCompletedData = frontendStats.slice(0, 10).map(dev => ({
        name: dev.name.split(' ')[0], // First name only for chart
        modules: dev.modulesCompleted
    }));

    const workloadData = [
        { name: "High", value: frontendStats.filter(d => d.modulesCompleted >= 10).length },
        { name: "Medium", value: frontendStats.filter(d => d.modulesCompleted >= 5 && d.modulesCompleted < 10).length },
        { name: "Low", value: frontendStats.filter(d => d.modulesCompleted < 5).length }
    ];

    const COLORS = ['#ec4899', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'];

    if (frontendStats.length === 0) {
        return (
            <div className={`h-full flex flex-col items-center justify-center ${className}`}>
                <div className="mb-8">
                    <h1 className="text-5xl font-display font-bold tracking-widest text-pink-400 uppercase mb-4">Frontend</h1>
                    <span className="px-4 py-2 bg-pink-500/20 border border-pink-500/40 rounded-full text-sm font-bold text-pink-300 uppercase tracking-wider">
                        Top Performer
                    </span>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-gray-400 mb-2">No Frontend Data</p>
                    <p className="text-sm text-gray-500">Add contributors through the Settings form</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`h-full overflow-y-auto p-6 space-y-6 ${className}`}>
            {/* Page Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                    <h1 className="text-5xl font-display font-bold tracking-widest text-pink-400 uppercase">Frontend</h1>
                    <span className="px-4 py-2 bg-pink-500/20 border border-pink-500/40 rounded-full text-sm font-bold text-pink-300 uppercase tracking-wider">
                        Top Performer
                    </span>
                </div>
            </div>

            {/* Top Performer Card */}
            <TopPerformerCard
                developer={{
                    name: topPerformer.name,
                    applicationName: topPerformer.applicationName,
                    modules: topPerformer.modulesCompleted,
                    completed: topPerformer.modulesCompleted,
                    platform: topPerformer.platform,
                    onTimeDelivery: topPerformer.onTimeDelivery,
                    performanceScore: topPerformer.performanceScore,
                    badge: topPerformer.performanceScore >= 80 ? "Top Performer" :
                        topPerformer.performanceScore >= 60 ? "Consistent Contributor" : "Rising Star"
                }}
                type="frontend"
            />

            {/* Leaderboard Table */}
            <PerformanceLeaderboardTable
                developers={leaderboardData}
                type="frontend"
            />

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Work Completed Chart */}
                <div className="bg-gray-900/50 border border-white/10 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Modules Completed per Developer</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={workCompletedData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                                labelStyle={{ color: '#ec4899' }}
                            />
                            <Legend />
                            <Bar dataKey="modules" fill="#ec4899" name="Modules" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Workload Distribution */}
                <div className="bg-gray-900/50 border border-white/10 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Workload Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={workloadData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {workloadData.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    );
}
