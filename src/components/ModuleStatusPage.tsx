import { useState, useEffect } from 'react';
import initialModuleData from '../utils/moduleData.json';
import {
    BarChart3,
    ChevronDown,
    ChevronRight,
    Clock,
    User,
    CheckCircle2,
    Circle,
    Calendar,
    Layers,
    Search,
    Filter,
    Edit2,
    Save,
    X
} from 'lucide-react';

const ModuleStatusPage = () => {
    const [modules, setModules] = useState<any[]>([]);
    const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
    const [searchTerm, setSearchTerm] = useState('');
    const [editingSub, setEditingSub] = useState<{ moduleIdx: number, subIdx: number } | null>(null);
    const [editValue, setEditValue] = useState<any>(null);

    useEffect(() => {
        setModules(initialModuleData);
    }, []);

    const toggleModule = (moduleName: string) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleName]: !prev[moduleName]
        }));
    };

    const startEditing = (moduleIdx: number, subIdx: number, sub: any) => {
        setEditingSub({ moduleIdx, subIdx });
        setEditValue({ ...sub });
    };

    const cancelEditing = () => {
        setEditingSub(null);
        setEditValue(null);
    };

    const saveEditing = () => {
        if (!editingSub || !editValue) return;

        const newModules = [...modules];
        newModules[editingSub.moduleIdx].subModules[editingSub.subIdx] = editValue;

        // Recalculate parent completion based on sub-modules
        const subModules = newModules[editingSub.moduleIdx].subModules;
        if (subModules && subModules.length > 0) {
            const totalCompletion = subModules.reduce((acc: number, sub: any) => {
                const val = sub.completion ? parseInt(sub.completion.toString()) : 0;
                return acc + (isNaN(val) ? 0 : val);
            }, 0);
            const avgCompletion = Math.round(totalCompletion / subModules.length);
            newModules[editingSub.moduleIdx].completion = `${avgCompletion}%`;
        }

        setModules(newModules);
        setEditingSub(null);
        setEditValue(null);
    };

    const filteredData = modules.filter((m: any) =>
        m.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.subModules?.some((sm: any) => sm.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const getCompletionColor = (completion?: string) => {
        if (!completion) return 'text-gray-400';
        const value = parseInt(completion.toString());
        if (value === 100) return 'text-emerald-500';
        if (value >= 50) return 'text-amber-500';
        return 'text-rose-500';
    };

    const getCompletionBg = (completion?: string) => {
        if (!completion) return 'bg-gray-100';
        const value = parseInt(completion.toString());
        if (value === 100) return 'bg-emerald-50';
        if (value >= 50) return 'bg-amber-50';
        return 'bg-rose-50';
    };

    return (
        <div className="bg-[#fcfdfe] min-h-screen p-8 font-sans w-full max-w-[1600px] mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 w-full">
                <div>
                    <h1 className="text-2xl font-black text-[#4f46e5] tracking-tight uppercase">Module Status Dashboard</h1>
                    <p className="text-gray-500 text-sm font-medium mt-1">Real-time tracking of development progress. Click edit to update records.</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search modules..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-500 hover:bg-gray-50 transition-colors">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 w-full">
                <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center mb-4">
                        <Layers className="w-6 h-6" />
                    </div>
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Total Modules</p>
                    <h3 className="text-2xl font-bold text-gray-900">{modules.length}</h3>
                </div>
                <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Completed</p>
                    <h3 className="text-2xl font-bold text-gray-900">
                        {modules.filter((m: any) => (m as any).completion === '100%' || (m as any).subModules?.every((sm: any) => parseInt(sm.completion || '0') === 100)).length}
                    </h3>
                </div>
                <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mb-4">
                        <Clock className="w-6 h-6" />
                    </div>
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">In Progress</p>
                    <h3 className="text-2xl font-bold text-gray-900">
                        {modules.filter((m: any) => parseInt((m as any).completion || '0') > 0 && parseInt((m as any).completion || '0') < 100).length}
                    </h3>
                </div>
                <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-4">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Upcoming Deadline</p>
                    <h3 className="text-2xl font-bold text-gray-900">Feb 17, 2026</h3>
                </div>
            </div>

            {/* Modules List */}
            <div className="space-y-4 w-full">
                {filteredData.map((module: any, mIdx: number) => (
                    <div
                        key={mIdx}
                        className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden transition-all hover:shadow-md"
                    >
                        <div
                            className={`p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 transition-colors ${expandedModules[module.module] ? 'border-b border-gray-50' : ''}`}
                        >
                            <div className="flex items-center gap-4 flex-1" onClick={() => toggleModule(module.module)}>
                                <div className={`p-2 rounded-lg ${expandedModules[module.module] ? 'bg-indigo-50 text-indigo-500' : 'bg-gray-50 text-gray-400'}`}>
                                    {expandedModules[module.module] ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                                </div>
                                <div>
                                    <h3 className="text-[15px] font-extrabold text-gray-900 uppercase tracking-tight">{module.module}</h3>
                                    <div className="flex items-center gap-4 mt-1">
                                        {module.assignee && (
                                            <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                                                <User className="w-3 h-3" />
                                                {module.assignee}
                                            </span>
                                        )}
                                        {module.deadline && (
                                            <span className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-400 uppercase tracking-wider">
                                                <Calendar className="w-3 h-3" />
                                                {module.deadline}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="hidden lg:flex flex-col items-end">
                                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-1">Backend Specs</span>
                                    <span className="text-[12px] font-bold text-gray-600 truncate max-w-[200px]">
                                        {module.backendInfo || (module.subModules?.[0]?.backendInfo) || '-'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex flex-col items-end mr-2">
                                        <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-1 text-right">Progress</span>
                                        <span className={`text-[13px] font-black ${getCompletionColor(module.completion || module.subModules?.[0]?.completion)}`}>
                                            {module.completion || (module.subModules?.every((sm: any) => sm.completion === '100' || sm.completion === '100%') ? '100%' : 'In Progress')}
                                        </span>
                                    </div>
                                    <div className="w-24 h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                        <div
                                            className={`h-full transition-all duration-500 ${(module.completion === '100%' || (module.subModules?.every((sm: any) => sm.completion === '100' || sm.completion === '100%'))) ? 'bg-emerald-500' : 'bg-indigo-500'
                                                }`}
                                            style={{ width: module.completion || (module.subModules?.every((sm: any) => sm.completion === '100' || sm.completion === '100%') ? '100%' : '50%') }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {expandedModules[module.module] && module.subModules && (
                            <div className="bg-gray-50/30 p-4 lg:p-6">
                                <div className="grid grid-cols-1 gap-3">
                                    {module.subModules.map((sub: any, sIdx: number) => {
                                        const isEditing = editingSub?.moduleIdx === mIdx && editingSub?.subIdx === sIdx;
                                        return (
                                            <div
                                                key={sIdx}
                                                className={`bg-white p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group ${isEditing ? 'border-indigo-500 shadow-lg ring-4 ring-indigo-50' : 'border-gray-100 hover:border-indigo-200'}`}
                                            >
                                                <div className="flex items-center gap-4 flex-1">
                                                    <div className={`p-1.5 rounded-full ${sub.completion === '100' || sub.completion === '100%' ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>
                                                        {sub.completion === '100' || sub.completion === '100%' ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                                                    </div>

                                                    {isEditing ? (
                                                        <input
                                                            className="text-[13px] font-bold text-gray-800 border-b-2 border-indigo-500 focus:outline-none w-full max-w-[300px]"
                                                            value={editValue.name}
                                                            onChange={(e) => setEditValue({ ...editValue, name: e.target.value })}
                                                        />
                                                    ) : (
                                                        <div>
                                                            <h4 className="text-[13px] font-bold text-gray-800 capitalize">{sub.name}</h4>
                                                            <p className="text-[11px] text-gray-400 font-medium">
                                                                {sub.assignee ? `Assigned to ${sub.assignee}` : 'Team Task'}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex flex-wrap items-center gap-6 md:gap-10">
                                                    {isEditing ? (
                                                        <div className="flex flex-col items-start gap-2">
                                                            <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Completion %</span>
                                                            <div className="flex items-center gap-3">
                                                                <input
                                                                    type="range"
                                                                    min="0"
                                                                    max="100"
                                                                    step="1"
                                                                    className="w-32 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                                                                    value={parseInt(editValue.completion || '0')}
                                                                    onChange={(e) => setEditValue({ ...editValue, completion: e.target.value })}
                                                                />
                                                                <span className="text-xs font-black text-indigo-500">{editValue.completion}%</span>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <>
                                                            {sub.frontend && (
                                                                <div className="flex flex-col lg:items-end">
                                                                    <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-0.5">Frontend</span>
                                                                    <span className="text-[11px] font-bold text-gray-600">{sub.frontend}</span>
                                                                </div>
                                                            )}
                                                            {sub.endDate && (
                                                                <div className="flex flex-col lg:items-end">
                                                                    <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-0.5">Timeline</span>
                                                                    <span className="text-[11px] font-bold text-gray-600">{sub.endDate}</span>
                                                                </div>
                                                            )}
                                                            <div className="flex items-center gap-2 min-w-[80px] justify-end">
                                                                <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${getCompletionBg(sub.completion)} ${getCompletionColor(sub.completion)}`}>
                                                                    {sub.completion ? (sub.completion.toString().includes('%') ? sub.completion : `${sub.completion}%`) : '0%'}
                                                                </span>
                                                            </div>
                                                        </>
                                                    )}

                                                    <div className="flex items-center gap-2 ml-4">
                                                        {isEditing ? (
                                                            <>
                                                                <button
                                                                    onClick={saveEditing}
                                                                    className="p-1.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-md shadow-emerald-100"
                                                                >
                                                                    <Save className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    onClick={cancelEditing}
                                                                    className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <button
                                                                onClick={() => startEditing(mIdx, sIdx, sub)}
                                                                className="p-1.5 bg-indigo-50 text-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {filteredData.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <BarChart3 className="w-8 h-8 text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-400">No modules found matching your search.</h3>
                        <button
                            onClick={() => setSearchTerm('')}
                            className="mt-4 text-[#4f46e5] font-bold hover:underline"
                        >
                            Clear search
                        </button>
                    </div>
                )}
            </div>

            <div className="mt-12 text-center text-gray-400 text-xs font-bold uppercase tracking-[0.2em] opacity-50">
                Generated Report • Last Update: {new Date().toLocaleDateString()}
            </div>
        </div>
    );
};

export default ModuleStatusPage;
