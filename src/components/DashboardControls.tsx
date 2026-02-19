import React, { useState } from 'react';
import { Settings, Users, RefreshCw, Calendar, Plus, X, Edit2, Trash2 } from 'lucide-react';
interface DashboardControlsProps {
    config: {
        target: number;
        completed: number;
        apisCompleted: number;
        apisTotal: number;
        startDate: string;
        endDate: string;
        leaderboard: Array<{ name: string; modules: number }>;
    };
    onConfigChange: (key: string, value: string | number) => void;
    onLeaderboardChange: (index: number, key: string, value: any) => void;
    onBulkLeaderboardUpdate?: (players: any[]) => void;
    onResetLeaderboard?: () => void;
    onAddContributor?: (contributor: { applicationName?: string; moduleNo?: number; frontendName?: string; frontendPlatform?: 'web' | 'mobile'; frontendModulesCompleted?: number; frontendSubModules?: number; backendName?: string; backendPlatform?: 'web' | 'mobile'; backendModulesCompleted?: number; backendApis?: number; backendSubModules?: number }) => void;
    contributors?: {
        frontend: Array<{
            name: string;
            applicationName?: string;
            modules: number[];
            modulesCompleted: number;
            platform?: 'web' | 'mobile';
            onTimeDelivery: number;
            performanceScore: number;
            subModules?: number;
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
            subModules?: number;
        }>;
    };
    onUpdateContributors?: (contributors: any) => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export const DashboardControls: React.FC<DashboardControlsProps> = ({
    config,
    onConfigChange,
    onResetLeaderboard,
    onAddContributor,
    contributors = { frontend: [], backend: [] },
    onUpdateContributors,
    isOpen,
    setIsOpen
}) => {
    const [showContributorForm, setShowContributorForm] = useState(false);
    const [editingContributor, setEditingContributor] = useState<{
        type: 'frontend' | 'backend';
        index: number;
    } | null>(null);
    const [contributorForm, setContributorForm] = useState({
        applicationName: '',
        frontendName: '',
        frontendPlatform: 'web' as 'web' | 'mobile',
        frontendModulesCompleted: 0,
        frontendSubModules: 0,
        backendName: '',
        backendPlatform: 'web' as 'web' | 'mobile',
        backendModulesCompleted: 0,
        backendSubModules: 0,
        backendApis: 0
    });



    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 p-4 bg-gray-800/80 backdrop-blur-md rounded-full border border-white/10 z-50 hover:bg-gray-700/80 transition-all hover:rotate-90"
            >
                <Settings className="w-6 h-6 text-cyan-400" />
            </button>

            <div className={`fixed bottom-24 right-6 w-96 max-h-[85vh] overflow-y-auto bg-[#0a0a0f] border border-white/20 rounded-2xl p-6 z-50 transition-all duration-300 transform origin-bottom-right custom-scrollbar ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                        Sprint Configuration
                    </h3>
                    <button
                        onClick={onResetLeaderboard}
                        className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-colors"
                        title="Emergency Data Reset"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* General Stats */}
                    <div className="bg-white/5 rounded-xl p-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">Total Target (SP)</label>
                                <input
                                    type="number"
                                    value={config.target}
                                    onChange={(e) => onConfigChange('target', parseInt(e.target.value) || 0)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-cyan-300 font-mono text-sm focus:outline-none focus:border-cyan-500"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">Completed (SP)</label>
                                <input
                                    type="number"
                                    value={config.completed}
                                    onChange={(e) => onConfigChange('completed', parseInt(e.target.value) || 0)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-pink-300 font-mono text-sm focus:outline-none focus:border-pink-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">APIs Completed</label>
                                <input
                                    type="number"
                                    value={config.apisCompleted}
                                    onChange={(e) => onConfigChange('apisCompleted', parseInt(e.target.value) || 0)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-blue-300 font-mono text-sm focus:outline-none focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">Total API Target</label>
                                <input
                                    type="number"
                                    value={config.apisTotal}
                                    onChange={(e) => onConfigChange('apisTotal', parseInt(e.target.value) || 0)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-gray-300 font-mono text-sm focus:outline-none focus:border-gray-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Timeline Configuration */}
                    <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2 mb-4">
                            <Calendar className="w-4 h-4 text-emerald-400" />
                            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-300">Duration</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-4 bg-white/5 rounded-xl p-4">
                            <div>
                                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">Start Date</label>
                                <input
                                    type="date"
                                    value={config.startDate}
                                    onChange={(e) => onConfigChange('startDate', e.target.value)}
                                    style={{ colorScheme: 'dark' }}
                                    className="w-full bg-black/40 border border-white/20 rounded-lg px-2 py-1.5 text-emerald-300 font-mono text-xs focus:outline-none focus:border-emerald-500 [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-50 hover:[&::-webkit-calendar-picker-indicator]:opacity-100 transition-all cursor-pointer"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">End Date</label>
                                <input
                                    type="date"
                                    value={config.endDate}
                                    onChange={(e) => onConfigChange('endDate', e.target.value)}
                                    style={{ colorScheme: 'dark' }}
                                    className="w-full bg-black/40 border border-white/20 rounded-lg px-2 py-1.5 text-red-300 font-mono text-xs focus:outline-none focus:border-red-500 [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-50 hover:[&::-webkit-calendar-picker-indicator]:opacity-100 transition-all cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Leaderboard Section */}
                    <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-pink-400" />
                                <h4 className="text-sm font-bold uppercase tracking-widest text-gray-300">Contributors</h4>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        setEditingContributor(null);
                                        setContributorForm({
                                            applicationName: '',
                                            frontendName: '',
                                            frontendPlatform: 'web',
                                            frontendModulesCompleted: 0,
                                            frontendSubModules: 0,
                                            backendName: '',
                                            backendPlatform: 'web',
                                            backendModulesCompleted: 0,
                                            backendSubModules: 0,
                                            backendApis: 0
                                        });
                                        setShowContributorForm(true);
                                    }}
                                    className="flex items-center gap-2 px-3 py-1 bg-pink-500/10 border border-pink-500/20 rounded text-[10px] uppercase font-bold text-pink-400 hover:bg-pink-500/20 transition-all"
                                >
                                    <Plus className="w-3 h-3" />
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Contributors Management Section */}
                    {onUpdateContributors && (
                        <div className="pt-4 border-t border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-purple-400" />
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-300">Performance Contributors</h4>
                                </div>
                                {(contributors.frontend.length > 0 || contributors.backend.length > 0) && (
                                    <button
                                        onClick={() => {
                                            if (confirm('Are you sure you want to clear all contributors?')) {
                                                onUpdateContributors({ frontend: [], backend: [] });
                                            }
                                        }}
                                        className="px-2 py-1 bg-red-500/10 border border-red-500/20 rounded text-[10px] uppercase font-bold text-red-400 hover:bg-red-500/20 transition-all"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>

                            {/* Frontend Contributors */}
                            {contributors.frontend.length > 0 && (
                                <div className="mb-4">
                                    <h5 className="text-xs font-bold text-pink-400 mb-2 uppercase">Frontend Developers</h5>
                                    <div className="space-y-2">
                                        {contributors.frontend.map((dev, idx) => (
                                            <div key={idx} className="bg-pink-500/5 border border-pink-500/20 rounded-lg p-3">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <div className="text-sm font-bold text-pink-300">{dev.name}</div>
                                                            {(dev as any).platform && (
                                                                <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${(dev as any).platform === 'web'
                                                                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                                                    : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                                    }`}>
                                                                    {(dev as any).platform}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="text-xs text-gray-400 mt-1">
                                                            {(dev as any).applicationName && (
                                                                <span className="text-cyan-400 font-bold">App: {(dev as any).applicationName} | </span>
                                                            )}
                                                            Modules: {dev.modulesCompleted} | Sub Modules: {dev.subModules || 0}
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => {
                                                                const dev = contributors.frontend[idx];
                                                                setContributorForm({
                                                                    applicationName: dev.applicationName || '',
                                                                    frontendName: dev.name,
                                                                    frontendPlatform: dev.platform || 'web',
                                                                    frontendModulesCompleted: dev.modulesCompleted,
                                                                    frontendSubModules: dev.subModules || 0,
                                                                    backendName: '',
                                                                    backendPlatform: 'web',
                                                                    backendModulesCompleted: 0,
                                                                    backendSubModules: 0,
                                                                    backendApis: 0
                                                                });
                                                                setEditingContributor({ type: 'frontend', index: idx });
                                                                setShowContributorForm(true);
                                                            }}
                                                            className="p-1.5 hover:bg-blue-500/20 rounded text-blue-400 hover:text-blue-300 transition-colors"
                                                            title="Edit"
                                                        >
                                                            <Edit2 className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                if (onUpdateContributors) {
                                                                    const newContributors = { ...contributors };
                                                                    newContributors.frontend = newContributors.frontend.filter((_, i) => i !== idx);
                                                                    onUpdateContributors(newContributors);
                                                                }
                                                            }}
                                                            className="p-1.5 hover:bg-red-500/20 rounded text-red-400 hover:text-red-300 transition-colors"
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Backend Contributors */}
                            {contributors.backend.length > 0 && (
                                <div className="mb-4">
                                    <h5 className="text-xs font-bold text-blue-400 mb-2 uppercase">Backend Developers</h5>
                                    <div className="space-y-2">
                                        {contributors.backend.map((dev, idx) => (
                                            <div key={idx} className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-3">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <div className="text-sm font-bold text-blue-300">{dev.name}</div>
                                                            {(dev as any).platform && (
                                                                <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${(dev as any).platform === 'web'
                                                                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                                                    : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                                    }`}>
                                                                    {(dev as any).platform}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="text-xs text-gray-400 mt-1">
                                                            {(dev as any).applicationName && (
                                                                <span className="text-cyan-400 font-bold">App: {(dev as any).applicationName} | </span>
                                                            )}
                                                            Modules: {dev.modulesCompleted} | APIs: {dev.apis} | Sub Modules: {dev.subModules || 0}
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => {
                                                                const dev = contributors.backend[idx];
                                                                setContributorForm({
                                                                    applicationName: dev.applicationName || '',
                                                                    frontendName: '',
                                                                    frontendPlatform: 'web',
                                                                    frontendModulesCompleted: 0,
                                                                    frontendSubModules: 0,
                                                                    backendName: dev.name,
                                                                    backendPlatform: dev.platform || 'web',
                                                                    backendModulesCompleted: dev.modulesCompleted,
                                                                    backendSubModules: dev.subModules || 0,
                                                                    backendApis: dev.apis
                                                                });
                                                                setEditingContributor({ type: 'backend', index: idx });
                                                                setShowContributorForm(true);
                                                            }}
                                                            className="p-1.5 hover:bg-blue-500/20 rounded text-blue-400 hover:text-blue-300 transition-colors"
                                                            title="Edit"
                                                        >
                                                            <Edit2 className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                if (onUpdateContributors) {
                                                                    const newContributors = { ...contributors };
                                                                    newContributors.backend = newContributors.backend.filter((_, i) => i !== idx);
                                                                    onUpdateContributors(newContributors);
                                                                }
                                                            }}
                                                            className="p-1.5 hover:bg-red-500/20 rounded text-red-400 hover:text-red-300 transition-colors"
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {contributors.frontend.length === 0 && contributors.backend.length === 0 && (
                                <div className="text-xs text-gray-500 text-center py-4">
                                    No contributors added yet. Use the "Add" button above to add contributors.
                                </div>
                            )}
                        </div>
                    )}

                    <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl text-[10px] text-cyan-400 leading-relaxed uppercase font-bold tracking-tight">
                        <span className="text-white">✅ AI DYNAMIC SYNC:</span> Logic updated! Now automatically detecting <b>Assignee</b> and <b>Progress</b> columns anywhere in your sheet.
                    </div>
                </div>
            </div>

            {/* Contributor Form Popup */}
            {showContributorForm && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-[#0a0a0f] border border-white/20 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-500">
                                {editingContributor ? 'Edit Contributor' : 'Add Contributor'}
                            </h3>
                            <button
                                onClick={() => {
                                    setShowContributorForm(false);
                                    setEditingContributor(null);
                                    setContributorForm({
                                        applicationName: '',
                                        frontendName: '',
                                        frontendPlatform: 'web',
                                        frontendModulesCompleted: 0,
                                        frontendSubModules: 0,
                                        backendName: '',
                                        backendPlatform: 'web',
                                        backendModulesCompleted: 0,
                                        backendSubModules: 0,
                                        backendApis: 0
                                    });
                                }}
                                className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Application Name */}
                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-2">Application Name *</label>
                                <input
                                    type="text"
                                    value={contributorForm.applicationName}
                                    onChange={(e) => setContributorForm({ ...contributorForm, applicationName: e.target.value })}
                                    placeholder="e.g., Temple Admin, Devote App"
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white uppercase focus:outline-none focus:border-cyan-500"
                                />
                            </div>

                            {/* Frontend Section */}
                            <div className="bg-pink-500/5 border border-pink-500/20 rounded-xl p-4">
                                <h4 className="text-sm font-bold text-pink-400 mb-4 uppercase tracking-wider">Frontend Contributor</h4>
                                <div className="grid grid-cols-4 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Developer Name</label>
                                        <input
                                            type="text"
                                            value={contributorForm.frontendName}
                                            onChange={(e) => setContributorForm({ ...contributorForm, frontendName: e.target.value })}
                                            placeholder="Enter name"
                                            className="w-full bg-black/40 border border-pink-500/30 rounded-lg px-3 py-2 text-pink-300 focus:outline-none focus:border-pink-500 uppercase"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Platform</label>
                                        <select
                                            value={contributorForm.frontendPlatform}
                                            onChange={(e) => setContributorForm({ ...contributorForm, frontendPlatform: e.target.value as 'web' | 'mobile' })}
                                            className="w-full bg-black/40 border border-pink-500/30 rounded-lg px-3 py-2 text-pink-300 focus:outline-none focus:border-pink-500 uppercase"
                                        >
                                            <option value="web">Web</option>
                                            <option value="mobile">Mobile</option>
                                        </select>
                                    </div>
                                    {/* Submodule selection removed — use Modules Completed numeric input only */}
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Modules Completed</label>
                                        <input
                                            type="number"
                                            value={contributorForm.frontendModulesCompleted}
                                            onChange={(e) => setContributorForm({ ...contributorForm, frontendModulesCompleted: parseInt(e.target.value) || 0 })}
                                            placeholder="0"
                                            className="w-full bg-black/40 border border-pink-500/30 rounded-lg px-3 py-2 text-pink-400 font-mono focus:outline-none focus:border-pink-500 text-right"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Sub Modules</label>
                                        <input
                                            type="number"
                                            value={contributorForm.frontendSubModules}
                                            onChange={(e) => setContributorForm({ ...contributorForm, frontendSubModules: parseInt(e.target.value) || 0 })}
                                            placeholder="0"
                                            className="w-full bg-black/40 border border-pink-500/30 rounded-lg px-3 py-2 text-pink-400 font-mono focus:outline-none focus:border-pink-500 text-right"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Backend Section */}
                            <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
                                <h4 className="text-sm font-bold text-blue-400 mb-4 uppercase tracking-wider">Backend Contributor</h4>
                                <div className="grid grid-cols-5 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Developer Name</label>
                                        <input
                                            type="text"
                                            value={contributorForm.backendName}
                                            onChange={(e) => setContributorForm({ ...contributorForm, backendName: e.target.value })}
                                            placeholder="Enter name"
                                            className="w-full bg-black/40 border border-blue-500/30 rounded-lg px-3 py-2 text-blue-300 focus:outline-none focus:border-blue-500 uppercase"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Platform</label>
                                        <select
                                            value={contributorForm.backendPlatform}
                                            onChange={(e) => setContributorForm({ ...contributorForm, backendPlatform: e.target.value as 'web' | 'mobile' })}
                                            className="w-full bg-black/40 border border-blue-500/30 rounded-lg px-3 py-2 text-blue-300 focus:outline-none focus:border-blue-500 uppercase"
                                        >
                                            <option value="web">Web</option>
                                            <option value="mobile">Mobile</option>
                                        </select>
                                    </div>
                                    {/* Submodule selection removed — use Modules Completed numeric input only */}
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Modules Completed</label>
                                        <input
                                            type="number"
                                            value={contributorForm.backendModulesCompleted}
                                            onChange={(e) => setContributorForm({ ...contributorForm, backendModulesCompleted: parseInt(e.target.value) || 0 })}
                                            placeholder="0"
                                            className="w-full bg-black/40 border border-blue-500/30 rounded-lg px-3 py-2 text-blue-400 font-mono focus:outline-none focus:border-blue-500 text-right"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">Sub Modules</label>
                                        <input
                                            type="number"
                                            value={contributorForm.backendSubModules}
                                            onChange={(e) => setContributorForm({ ...contributorForm, backendSubModules: parseInt(e.target.value) || 0 })}
                                            placeholder="0"
                                            className="w-full bg-black/40 border border-blue-500/30 rounded-lg px-3 py-2 text-blue-400 font-mono focus:outline-none focus:border-blue-500 text-right"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-2">APIs Created</label>
                                        <input
                                            type="number"
                                            value={contributorForm.backendApis}
                                            onChange={(e) => setContributorForm({ ...contributorForm, backendApis: parseInt(e.target.value) || 0 })}
                                            placeholder="0"
                                            className="w-full bg-black/40 border border-blue-500/30 rounded-lg px-3 py-2 text-blue-400 font-mono focus:outline-none focus:border-blue-500 text-right"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Info Note */}
                            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3">
                                <p className="text-xs text-yellow-300">
                                    💡 <strong>Tip:</strong> Same person can work on both frontend and backend. Enter the same name in both fields to combine their contributions.
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        if (!contributorForm.applicationName || (!contributorForm.frontendName && !contributorForm.backendName)) return;

                                        if (editingContributor && onUpdateContributors) {
                                            // Update existing contributor
                                            const newContributors = { ...contributors };
                                            if (editingContributor.type === 'frontend') {
                                                const dev = newContributors.frontend[editingContributor.index];
                                                dev.name = contributorForm.frontendName;
                                                dev.applicationName = contributorForm.applicationName;
                                                dev.platform = contributorForm.frontendPlatform;
                                                dev.modulesCompleted = contributorForm.frontendModulesCompleted;
                                                dev.subModules = contributorForm.frontendSubModules;
                                                dev.performanceScore = Math.round((contributorForm.frontendModulesCompleted * 30 + (contributorForm.frontendSubModules * 5) + dev.onTimeDelivery * 0.7));
                                            } else {
                                                const dev = newContributors.backend[editingContributor.index];
                                                dev.name = contributorForm.backendName;
                                                dev.applicationName = contributorForm.applicationName;
                                                dev.platform = contributorForm.backendPlatform;
                                                dev.modulesCompleted = contributorForm.backendModulesCompleted;
                                                dev.subModules = contributorForm.backendSubModules;
                                                dev.apis = contributorForm.backendApis;
                                                dev.performanceScore = Math.round((contributorForm.backendModulesCompleted * 20 + contributorForm.backendApis * 2 + (contributorForm.backendSubModules * 5) + dev.onTimeDelivery * 0.8));
                                            }
                                            // Sort by performance score
                                            newContributors.frontend.sort((a, b) => b.performanceScore - a.performanceScore);
                                            newContributors.backend.sort((a, b) => b.performanceScore - a.performanceScore);
                                            onUpdateContributors(newContributors);
                                        } else if (onAddContributor) {
                                            // Add new contributor
                                            onAddContributor({
                                                applicationName: contributorForm.applicationName,
                                                frontendName: contributorForm.frontendName,
                                                frontendPlatform: contributorForm.frontendPlatform,
                                                frontendModulesCompleted: contributorForm.frontendModulesCompleted,
                                                frontendSubModules: contributorForm.frontendSubModules,
                                                backendName: contributorForm.backendName,
                                                backendPlatform: contributorForm.backendPlatform,
                                                backendModulesCompleted: contributorForm.backendModulesCompleted,
                                                backendSubModules: contributorForm.backendSubModules,
                                                backendApis: contributorForm.backendApis
                                            });
                                        }

                                        setShowContributorForm(false);
                                        setEditingContributor(null);
                                        setContributorForm({
                                            applicationName: '',
                                            frontendName: '',
                                            frontendPlatform: 'web',
                                            frontendModulesCompleted: 0,
                                            frontendSubModules: 0,
                                            backendName: '',
                                            backendPlatform: 'web',
                                            backendModulesCompleted: 0,
                                            backendSubModules: 0,
                                            backendApis: 0
                                        });
                                    }}
                                    disabled={!contributorForm.applicationName || (!contributorForm.frontendName && !contributorForm.backendName)}
                                    className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-500/20 to-blue-500/20 border border-pink-500/30 rounded-lg text-sm font-bold text-white hover:from-pink-500/30 hover:to-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {editingContributor ? (
                                        <>
                                            <Edit2 className="w-4 h-4" />
                                            Update Contributor
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="w-4 h-4" />
                                            Add Contributor
                                        </>
                                    )}
                                </button>
                                <button
                                    onClick={() => {
                                        setShowContributorForm(false);
                                        setEditingContributor(null);
                                        setContributorForm({
                                            applicationName: '',
                                            frontendName: '',
                                            frontendPlatform: 'web',
                                            frontendModulesCompleted: 0,
                                            frontendSubModules: 0,
                                            backendName: '',
                                            backendPlatform: 'web',
                                            backendModulesCompleted: 0,
                                            backendSubModules: 0,
                                            backendApis: 0
                                        });
                                    }}
                                    className="px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-sm font-bold text-gray-300 hover:bg-gray-700/50 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
