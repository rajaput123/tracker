import {
    Plus,
    Settings,
    Layout,
    Layers,
    AlertCircle,
    Clock,
    ShieldCheck,
    Zap,
    CheckCircle2,
    FileText
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, subValue, colorClass, iconBg }: any) => (
    <div className="bg-white p-5 rounded-xl border border-gray-100 flex items-center gap-4 w-full">
        <div className={`p-3 rounded-xl ${iconBg} ${colorClass} shrink-0`}>
            <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
            <span className="text-gray-400 text-[11px] font-bold uppercase tracking-wider block mb-0.5">{label}</span>
            <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-gray-900 leading-none">{value}</span>
                {subValue && (
                    <span className="text-emerald-500 text-[11px] font-bold">{subValue}</span>
                )}
            </div>
        </div>
    </div>
);

const ActivityItem = ({ icon: Icon, title, subtitle, time, iconColor, iconBg }: any) => (
    <div className="flex gap-4 py-4 border-b border-gray-50 last:border-0 last:pb-0 group hover:bg-gray-50/50 transition-colors rounded-lg px-2 -mx-2">
        <div className={`p-2.5 rounded-xl ${iconBg} ${iconColor} h-fit shrink-0`}>
            <Icon className="w-4.5 h-4.5" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-0.5">
                <h4 className="text-[12px] font-bold text-gray-800 truncate uppercase tracking-tight">{title}</h4>
                <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap ml-2">{time}</span>
            </div>
            <p className="text-[11px] text-gray-500 font-medium truncate">{subtitle}</p>
        </div>
    </div>
);

const ApplicationsPage = () => {
    return (
        <div className="bg-[#fcfdfe] min-h-screen p-8 font-sans w-full max-w-[1600px] mx-auto">
            {/* Top Header - Matching Mock Exactly */}
            <div className="flex justify-between items-center mb-8 w-full">
                <h1 className="text-2xl font-bold text-[#4f46e5] tracking-tight">Applications</h1>
                <button className="bg-[#4f46e5] hover:bg-[#4338ca] text-white px-5 py-2.5 rounded-lg text-[13px] font-bold flex items-center gap-2 transition-all">
                    <Plus className="w-4 h-4" />
                    Connect Application
                </button>
            </div>

            {/* Stats Cards Row - STRICT GRID FOR HORIZONTAL ALIGNMENT */}
            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-5 mb-10 w-full">
                <StatCard
                    icon={Layout}
                    label="Connected Apps"
                    value="0"
                    subValue=""
                    colorClass="text-blue-500"
                    iconBg="bg-blue-50"
                />
                <StatCard
                    icon={Layers}
                    label="APIs Monitored"
                    value="0"
                    subValue=""
                    colorClass="text-emerald-500"
                    iconBg="bg-emerald-50"
                />
                <StatCard
                    icon={AlertCircle}
                    label="Failed Connections"
                    value="0"
                    subValue=""
                    colorClass="text-rose-500"
                    iconBg="bg-rose-50"
                />
                <StatCard
                    icon={Settings}
                    label="Environments Configured"
                    value="0"
                    subValue=""
                    colorClass="text-warning text-amber-500"
                    iconBg="bg-amber-50"
                />
                <StatCard
                    icon={Clock}
                    label="Last Sync"
                    value="No Data"
                    subValue=""
                    colorClass="text-gray-500"
                    iconBg="bg-gray-50"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {/* Main Content Area */}
                <div className="lg:col-span-3 bg-white rounded-[32px] border border-gray-100 p-14 relative overflow-hidden">
                    <div className="flex flex-col xl:flex-row items-center gap-20">

                        {/* Robot Illustration - Premium CSS version */}
                        <div className="flex-1 flex justify-center scale-110">
                            <div className="relative w-80 h-80">
                                <div className="absolute inset-0 bg-indigo-50/40 rounded-full animate-pulse-slow blur-3xl"></div>
                                <div className="relative z-10 w-full h-full flex items-center justify-center">
                                    <div className="relative w-56 h-56 bg-white rounded-[48px] border border-indigo-50 flex flex-col items-center justify-center p-10 animate-float">
                                        <div className="w-32 h-18 bg-[#4f46e5] rounded-[24px] flex items-center justify-center gap-4 relative shadow-inner mb-6">
                                            <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
                                            <div className="w-4 h-4 bg-white rounded-full animate-pulse delay-500"></div>
                                        </div>
                                        <div className="w-36 h-3 bg-slate-100 rounded-full mb-3"></div>
                                        <div className="w-24 h-3 bg-slate-50 rounded-full"></div>
                                    </div>
                                    {/* Floating cards around bot */}
                                    <div className="absolute top-0 right-4 bg-white p-4 rounded-2xl border border-indigo-50 animate-float delay-700">
                                        <Layout className="w-8 h-8 text-indigo-500" />
                                    </div>
                                    <div className="absolute bottom-8 -left-8 bg-white p-4 rounded-2xl border border-indigo-50 animate-float delay-1000">
                                        <ShieldCheck className="w-8 h-8 text-emerald-500" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="flex-[1.3] text-left">
                            <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight leading-tight">Connect Your Application</h2>
                            <p className="text-gray-500 mb-14 text-xl leading-relaxed font-medium opacity-90">
                                Connect your product or service to monitor APIs, run automated tests, and track performance effortlessly.
                            </p>

                            <div className="space-y-12 mb-14">
                                <div className="flex items-start gap-6 group cursor-default">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                        <Plus className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-gray-900 text-lg mb-1.5">Add Your Application</h3>
                                        <p className="text-sm text-gray-400 font-bold leading-normal">Enter details like type, endpoint, and environment.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6 group cursor-default">
                                    <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center shrink-0 border border-indigo-100 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                                        <ShieldCheck className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-gray-900 text-lg mb-1.5">Configure Authentication</h3>
                                        <p className="text-sm text-gray-400 font-bold leading-normal">Set up the required auth for secure connectivity.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6 group cursor-default">
                                    <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                                        <Zap className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-gray-900 text-lg mb-1.5">Monitor & Test</h3>
                                        <p className="text-sm text-gray-400 font-bold leading-normal">Run automated tests and monitor API health.</p>
                                    </div>
                                </div>
                            </div>

                            <button className="bg-[#4f46e5] hover:bg-[#4338ca] text-white px-14 py-5 rounded-2xl font-black transition-all active:scale-95 text-xl tracking-tight">
                                Connect Application
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sidebar Sections */}
                <div className="space-y-10">
                    <div className="bg-white rounded-3xl border border-gray-100 p-8">
                        <h3 className="text-[13px] font-black text-gray-900 mb-8 uppercase tracking-[0.14em] opacity-60">Recent Activity</h3>
                        <div className="space-y-2">
                            <ActivityItem
                                icon={AlertCircle}
                                title="API Health Check Failed"
                                subtitle="1eeton1th5"
                                time="2 min ago"
                                iconColor="text-rose-500"
                                iconBg="bg-rose-50"
                            />
                            <ActivityItem
                                icon={Settings}
                                title="New Environment Added"
                                subtitle="3eeton1th5"
                                time="5 min ago"
                                iconColor="text-amber-500"
                                iconBg="bg-amber-50"
                            />
                            <ActivityItem
                                icon={FileText}
                                title="Swagger Spec Uploaded"
                                subtitle="5eeton1th5"
                                time="12 min ago"
                                iconColor="text-amber-500"
                                iconBg="bg-amber-50"
                            />
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-gray-100 p-8">
                        <h3 className="text-[13px] font-black text-gray-900 mb-8 uppercase tracking-[0.14em] opacity-60">Getting Started Guide</h3>
                        <div className="space-y-6">
                            {[
                                "Connect your first application",
                                "Configure API authentication",
                                "Create and run automated tests"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-4 text-[15px] font-bold text-gray-600 transition-all hover:translate-x-1 cursor-default">
                                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 stroke-[2.5]" />
                                    <span>{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Styles for animation */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float 6s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}} />
        </div>
    );
};

export default ApplicationsPage;
