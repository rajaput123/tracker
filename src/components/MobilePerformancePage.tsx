import PerformanceLeaderboardTable from "./PerformanceLeaderboardTable";



interface MobilePerformancePageProps {
    contributors: {
        frontend: Array<{
            name: string;
            applicationName?: string;
            modules: number[];
            modulesCompleted: number;
            platform?: 'web' | 'mobile';
            onTimeDelivery: number;
            performanceScore: number;
        }>;
        backend: Array<{
            name: string;
            applicationName?: string;
            modules: number[];
            modulesCompleted: number;
            platform?: 'web' | 'mobile';
            apis: number;
            onTimeDelivery: number;
            performanceScore: number;
        }>;
    };
    className?: string;
}

export default function MobilePerformancePage({ contributors, className = "" }: MobilePerformancePageProps) {
    // Filter mobile contributors from both frontend and backend
    const mobileFrontend = contributors.frontend.filter(dev => dev.platform === 'mobile');
    const mobileBackend = contributors.backend.filter(dev => dev.platform === 'mobile');

    // Sort frontend by subModules, backend by APIs
    const sortedFrontend = [...mobileFrontend].sort((a, b) => ((b as any).subModules || 0) - ((a as any).subModules || 0));
    const sortedBackend = [...mobileBackend].sort((a, b) => (b.apis || 0) - (a.apis || 0));

    // Prepare leaderboard data for frontend
    const frontendLeaderboardData = sortedFrontend.map((dev, idx) => ({
        rank: idx + 1,
        name: dev.name,
        applicationName: dev.applicationName,
        platform: dev.platform,
        modulesCompleted: dev.modulesCompleted,
        type: 'frontend' as const,
        apis: 0,
        subModules: (dev as any).subModules || 0,
        modules: dev.modules.sort((a, b) => a - b),
        completion: dev.onTimeDelivery,
        performanceScore: dev.performanceScore
    }));

    // Prepare leaderboard data for backend
    const backendLeaderboardData = sortedBackend.map((dev, idx) => ({
        rank: idx + 1,
        name: dev.name,
        applicationName: dev.applicationName,
        platform: dev.platform,
        modulesCompleted: dev.modulesCompleted,
        type: 'backend' as const,
        apis: dev.apis || 0,
        subModules: (dev as any).subModules || 0,
        modules: dev.modules.sort((a, b) => a - b),
        completion: dev.onTimeDelivery,
        performanceScore: dev.performanceScore
    }));

    if (mobileFrontend.length === 0 && mobileBackend.length === 0) {
        return (
            <div className={`h-full flex flex-col items-center justify-center ${className}`}>
                <div className="mb-8">
                    <h1 className="text-5xl font-display font-bold tracking-widest text-green-400 uppercase mb-4">Mobile</h1>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-gray-400 mb-2">No Mobile Data</p>
                    <p className="text-sm text-gray-500">Add mobile contributors through the Settings form</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`h-full overflow-y-auto p-6 space-y-6 ${className}`}>
            {/* Page Header */}
            <div className="flex items-center justify-center mb-6">
                <h1 className="text-4xl font-bold text-green-400 uppercase tracking-wider">Top Mobile Performance</h1>
            </div>

            {/* Grid Layout: Frontend and Backend */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Frontend Mobile Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-2xl font-bold text-pink-400 uppercase tracking-wider">Frontend</h2>
                        <span className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full text-xs font-bold text-green-300 uppercase">
                            Mobile
                        </span>
                    </div>
                    {mobileFrontend.length > 0 ? (
                        <>
                            <PerformanceLeaderboardTable
                                developers={frontendLeaderboardData}
                                type="frontend"
                            />
                        </>
                    ) : (
                        <div className="bg-gray-900/50 border border-white/10 rounded-xl p-8 text-center">
                            <p className="text-gray-400">No Frontend Mobile contributors</p>
                        </div>
                    )}
                </div>

                {/* Backend Mobile Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-2xl font-bold text-blue-400 uppercase tracking-wider">Backend</h2>
                        <span className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full text-xs font-bold text-green-300 uppercase">
                            Mobile
                        </span>
                    </div>
                    {mobileBackend.length > 0 ? (
                        <>
                            <PerformanceLeaderboardTable
                                developers={backendLeaderboardData}
                                type="backend"
                            />
                        </>
                    ) : (
                        <div className="bg-gray-900/50 border border-white/10 rounded-xl p-8 text-center">
                            <p className="text-gray-400">No Backend Mobile contributors</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
