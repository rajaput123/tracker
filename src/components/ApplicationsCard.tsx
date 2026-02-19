import { Layers, CheckCircle2, AlertCircle } from "lucide-react";

interface ApplicationsCardProps {
    className?: string;
    config?: any;
}

export default function ApplicationsCard({ className = "" }: ApplicationsCardProps) {
    const apps = [
        { name: "Temple Ops", status: "Active", health: 98, apis: 42 },
        { name: "Donation Gateway", status: "Active", health: 100, apis: 12 },
        { name: "Devotee Portal", status: "Warning", health: 85, apis: 28 },
        { name: "Inventory Sync", status: "Syncing", health: 92, apis: 15 }
    ];

    return (
        <div className={`relative border border-blue-500/30 rounded-3xl p-8 bg-[#0a0a0f] mx-4 overflow-hidden flex flex-col h-full ${className}`}>
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

            <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-blue-500 flex items-center justify-center rounded-lg">
                        <Layers className="text-white w-10 h-10" />
                    </div>
                    <h2 className="text-6xl font-display font-bold tracking-widest text-white">APPLICATIONS</h2>
                </div>
                <div className="text-4xl font-mono text-blue-200/50 tracking-widest">
                    05<span className="text-gray-400">/06</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 flex-grow">
                {apps.map((app, idx) => (
                    <div key={idx} className="glass-panel p-6 flex flex-col justify-between border-l-4 border-l-blue-500">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-100 mb-1">{app.name}</h3>
                                <div className="flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${app.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{app.status}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-display font-bold text-blue-400">{app.health}%</div>
                                <div className="text-[10px] text-gray-500 font-bold uppercase">Health</div>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-between items-center text-gray-400">
                            <span className="text-xs font-mono font-bold uppercase tracking-widest">{app.apis} APIs Linked</span>
                            {app.health > 95 ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-amber-500" />}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
