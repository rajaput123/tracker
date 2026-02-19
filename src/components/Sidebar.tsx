import {
    LayoutDashboard,
    Layers,
    FileCode,
    Inbox,
    PlayCircle,
    History,
    Shield,
    BarChart3
} from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'module-status', icon: BarChart3, label: 'Module Status' },
        { id: 'applications', icon: Layers, label: 'Applications' },
        { id: 'functional-contracts', icon: FileCode, label: 'Functional Contracts' },
        { id: 'test-cases', icon: Inbox, label: 'Test Cases' },
        { id: 'execution', icon: PlayCircle, label: 'Execution' },
        { id: 'history', icon: History, label: 'History Runs' },
        { id: 'security', icon: Shield, label: 'Security' },
    ];

    return (
        <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0 font-sans shadow-sm z-50">
            <div className="p-6">
                <div className="text-[#4f46e5] text-xl font-black mb-8 px-2 tracking-tight">
                    Test Management Tool
                </div>

                <nav className="space-y-1">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === item.id
                                ? 'bg-[#eff6ff] text-[#4f46e5]'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                                }`}
                        >
                            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-[#4f46e5]' : 'text-gray-400'}`} />
                            {item.label}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-gray-50">
                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="w-9 h-9 bg-[#4f46e5] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
                        T
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-bold text-gray-900 truncate">Test</p>
                        <p className="text-[12px] text-gray-500 truncate font-medium">user</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
