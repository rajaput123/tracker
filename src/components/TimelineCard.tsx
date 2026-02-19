import { Calendar, Clock, AlertTriangle } from "lucide-react";

interface TimelineCardProps {
    className?: string;
    config: {
        endDate: string;
    };
}

export default function TimelineCard({ className = "", config }: TimelineCardProps) {
    const deadlines = [
        { task: "Temple Structure", date: "Feb 21", status: "Critical", phase: "Architecture" },
        { task: "Pr & Communication", date: "Feb 21", status: "Pending", phase: "Engagement" },
        { task: "Ritual & Darshana", date: "Feb 21", status: "Critical", phase: "Operations" },
        { task: "VIP Management", date: "Feb 23", status: "Buffer", phase: "Relations" },
        { task: "Donation Gateway", date: "Feb 23", status: "Buffer", phase: "Fintech" }
    ];

    return (
        <div className={`relative border border-red-500/30 rounded-3xl p-6 bg-[#0a0a0f] mx-4 overflow-hidden flex flex-col h-full ${className}`}>
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50"></div>

            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-red-600 flex items-center justify-center rounded-xl">
                        <Calendar className="text-white w-8 h-8" />
                    </div>
                    <h2 className="text-5xl font-display font-bold tracking-widest text-white uppercase italic font-black">Timeline</h2>
                </div>
                <div className="text-2xl font-mono text-red-200/50 tracking-widest">
                    05<span className="text-gray-400">/05</span>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8 flex-grow">
                {/* Main Countdown / Status */}
                <div className="col-span-4 glass-panel p-6 flex flex-col items-center justify-center border border-red-500/20">
                    <Clock className="w-24 h-24 text-red-500 mb-4 animate-pulse" />
                    <div className="text-center flex flex-col items-center">
                        <div className="text-gray-400 font-mono text-lg uppercase tracking-widest mb-2 font-bold">Final Cutoff</div>
                        <div className="text-[6.5rem] leading-none font-display font-black text-white">{new Date(config.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        <div className="mt-8 w-max px-10 py-4 bg-red-600 border border-red-400 rounded-xl text-white font-black text-sm uppercase tracking-[0.2em] shadow-lg shadow-red-900/40 italic">
                            Final Release Phase
                        </div>
                    </div>
                </div>

                {/* Deadlines List */}
                <div className="col-span-8 flex flex-col">
                    <div className="grid grid-cols-4 px-4 py-4 text-sm uppercase font-black text-white tracking-[0.3em] border-b-2 border-red-500/40 mb-2">
                        <div className="col-span-2">Milestone</div>
                        <div>Deadline</div>
                        <div className="text-right">Focus Area</div>
                    </div>
                    <div className="space-y-2 flex-grow">
                        {deadlines.map((dl, i) => (
                            <div key={i} className="group relative p-3 bg-white/2 hover:bg-white/5 border border-white/5 rounded-xl transition-all">
                                <div className="grid grid-cols-4 items-center">
                                    <div className="col-span-2 flex items-center gap-4">
                                        <div className={`w-2.5 h-2.5 rounded-full ${dl.status === 'Critical' ? 'bg-red-500' : dl.status === 'Pending' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                                        <span className="text-2xl font-bold text-gray-200 uppercase tracking-tight">{dl.task}</span>
                                    </div>
                                    <div className="text-xl font-mono text-gray-400">{dl.date}</div>
                                    <div className="text-right">
                                        <span className="px-3 py-1 bg-gray-800 rounded text-[10px] font-bold text-gray-400 uppercase tracking-tighter border border-white/5">{dl.phase}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="mt-6 flex items-center gap-6 p-6 bg-amber-500/10 border-2 border-amber-500/30 rounded-2xl min-h-0 shadow-[0_0_30px_rgba(245,158,11,0.05)]">
                            <AlertTriangle className="text-amber-500 w-12 h-12 shrink-0 animate-pulse" />
                            <div className="flex-1">
                                <span className="font-black text-amber-500 uppercase block mb-2 text-2xl tracking-[0.3em]">Sprint Alert:</span>
                                <div className="text-3xl text-amber-50/90 font-bold leading-tight uppercase tracking-tight">
                                    All sub-modules under "Temple Admin" must be 100% completed before the internal audit phase.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
