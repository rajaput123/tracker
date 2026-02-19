import PerformanceLeaderboardTable from "./PerformanceLeaderboardTable";

interface WebPerformancePageProps {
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

export default function WebPerformancePage({ contributors, className = "" }: WebPerformancePageProps) {
    // Filter web contributors from both frontend and backend
    const webFrontend = contributors.frontend.filter(dev => dev.platform === 'web');
    const webBackend = contributors.backend.filter(dev => dev.platform === 'web');

    // Sort frontend by subModules, backend by APIs
    const sortedFrontend = [...webFrontend].sort((a, b) => ((b as any).subModules || 0) - ((a as any).subModules || 0));
    const sortedBackend = [...webBackend].sort((a, b) => (b.apis || 0) - (a.apis || 0));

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

    if (webFrontend.length === 0 && webBackend.length === 0) {
        return (
            <div className={`h-full flex flex-col items-center justify-center ${className}`}>
                <div className="mb-8">
                    <h1 className="text-5xl font-display font-bold tracking-widest text-cyan-400 uppercase mb-4">Web</h1>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-gray-400 mb-2">No Web Data</p>
                    <p className="text-sm text-gray-500">Add web contributors through the Settings form</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`h-full overflow-y-auto p-6 space-y-6 ${className}`}>
            {/* Page Header */}
            <div className="flex items-center justify-center mb-6">
                <h1 className="text-4xl font-bold text-cyan-400 uppercase tracking-wider">Top Web Performance</h1>
            </div>

            {/* Grid Layout: Frontend and Backend */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Frontend Web Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-2xl font-bold text-pink-400 uppercase tracking-wider">Frontend</h2>
                        <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 rounded-full text-xs font-bold text-cyan-300 uppercase">
                            Web
                        </span>
                    </div>
                    {webFrontend.length > 0 ? (
                        <>
                            <PerformanceLeaderboardTable
                                developers={frontendLeaderboardData}
                                type="frontend"
                            />
                        </>
                    ) : (
                        <div className="bg-gray-900/50 border border-white/10 rounded-xl p-8 text-center">
                            <p className="text-gray-400">No Frontend Web contributors</p>
                        </div>
                    )}
                </div>

                {/* Backend Web Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-2xl font-bold text-blue-400 uppercase tracking-wider">Backend</h2>
                        <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 rounded-full text-xs font-bold text-cyan-300 uppercase">
                            Web
                        </span>
                    </div>
                    {webBackend.length > 0 ? (
                        <>
                            <PerformanceLeaderboardTable
                                developers={backendLeaderboardData}
                                type="backend"
                            />
                        </>
                    ) : (
                        <div className="bg-gray-900/50 border border-white/10 rounded-xl p-8 text-center">
                            <p className="text-gray-400">No Backend Web contributors</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
