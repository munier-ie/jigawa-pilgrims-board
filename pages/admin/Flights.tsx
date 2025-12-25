import React from 'react';

const Flights = () => {
    return (
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <a className="hover:text-primary transition-colors" href="/admin/dashboard">Dashboard</a>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                <span className="text-gray-900 dark:text-white font-medium">Manage Flights</span>
            </div>
            {/* Page Header & Action */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">Flight Schedules</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage departures, arrivals, and live flight statuses for Jigawa pilgrims.</p>
                </div>
                <button className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 font-bold text-sm min-w-max">
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    <span>Add New Flight</span>
                </button>
            </div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-surface-light dark:bg-[#1a2e1a] bg-white p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Flights</p>
                        <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">airplane_ticket</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">145</p>
                    <p className="text-xs text-green-600 dark:text-green-400 font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">trending_up</span>
                        +12% vs last Hajj
                    </p>
                </div>
                <div className="bg-surface-light dark:bg-[#1a2e1a] bg-white p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Scheduled</p>
                        <span className="material-symbols-outlined text-blue-500 bg-blue-50 dark:bg-blue-900/20 p-1.5 rounded-lg">calendar_clock</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">42</p>
                    <p className="text-xs text-gray-400 font-medium">Next: JIG-045 in 2h</p>
                </div>
                <div className="bg-surface-light dark:bg-[#1a2e1a] bg-white p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">In-Air</p>
                        <span className="material-symbols-outlined text-amber-500 bg-amber-50 dark:bg-amber-900/20 p-1.5 rounded-lg">flight</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">8</p>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-medium animate-pulse">Live Tracking Active</p>
                </div>
                <div className="bg-surface-light dark:bg-[#1a2e1a] bg-white p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Landed</p>
                        <span className="material-symbols-outlined text-green-500 bg-green-50 dark:bg-green-900/20 p-1.5 rounded-lg">flight_land</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">95</p>
                    <p className="text-xs text-green-600 dark:text-green-400 font-medium">Safely arrived in Jeddah</p>
                </div>
            </div>
            {/* Filters & Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 bg-surface-light dark:bg-[#1a2e1a] bg-white p-4 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="relative flex-1">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                    <input className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow" placeholder="Search by Flight No. or Airline..." type="text" />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative min-w-[180px]">
                        <select className="w-full appearance-none pl-4 pr-10 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none cursor-pointer">
                            <option value="">All Statuses</option>
                            <option value="scheduled">Scheduled</option>
                            <option value="in-air">In-Air</option>
                            <option value="landed">Landed</option>
                            <option value="delayed">Delayed</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                    </div>
                    <div className="relative">
                        <input className="w-full sm:w-auto pl-4 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none uppercase tracking-wide text-gray-500" type="date" />
                    </div>
                    <button className="flex items-center justify-center px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Export Data">
                        <span className="material-symbols-outlined">download</span>
                    </button>
                </div>
            </div>
            {/* Data Table */}
            <div className="bg-surface-light dark:bg-[#1a2e1a] bg-white rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Flight No.</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Airline</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Route</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Departure</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Arrival</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pax</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="py-4 px-6 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            {/* Row 1: In-Air */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">flight</span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">JIG-001</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <div className="size-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-[10px]" title="Max Air">M</div>
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Max Air</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">DUT → JED</td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>12 Oct, 08:00</div>
                                    <div className="text-xs text-gray-400">AM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>12 Oct, 02:00</div>
                                    <div className="text-xs text-gray-400">PM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">450</td>
                                <td className="py-4 px-6">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                                        </span>
                                        In-Air
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/10 rounded transition-colors" title="Update Status">
                                            <span className="material-symbols-outlined text-[20px]">update</span>
                                        </button>
                                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors" title="Edit">
                                            <span className="material-symbols-outlined text-[20px]">edit</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            {/* Row 2: Scheduled */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">flight</span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">JIG-045</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <div className="size-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-[10px]" title="Azman Air">A</div>
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Azman Air</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">DUT → MED</td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>12 Oct, 04:00</div>
                                    <div className="text-xs text-gray-400">PM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>12 Oct, 10:00</div>
                                    <div className="text-xs text-gray-400">PM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">520</td>
                                <td className="py-4 px-6">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50">
                                        Scheduled
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/10 rounded transition-colors" title="Update Status">
                                            <span className="material-symbols-outlined text-[20px]">update</span>
                                        </button>
                                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors" title="Edit">
                                            <span className="material-symbols-outlined text-[20px]">edit</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            {/* Row 3: Landed */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">flight</span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">JIG-009</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <div className="size-6 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-[10px]" title="Flynas">F</div>
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Flynas</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">DUT → JED</td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>11 Oct, 06:00</div>
                                    <div className="text-xs text-gray-400">AM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>11 Oct, 12:30</div>
                                    <div className="text-xs text-gray-400">PM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">410</td>
                                <td className="py-4 px-6">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800/50">
                                        Landed
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/10 rounded transition-colors" title="Update Status">
                                            <span className="material-symbols-outlined text-[20px]">update</span>
                                        </button>
                                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors" title="Edit">
                                            <span className="material-symbols-outlined text-[20px]">edit</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            {/* Row 4: Delayed */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">flight</span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">JIG-032</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <div className="size-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-[10px]" title="Max Air">M</div>
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Max Air</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">DUT → MED</td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div className="line-through text-gray-400">12 Oct, 09:00</div>
                                    <div className="text-red-500 font-medium">12 Oct, 11:30</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>12 Oct, 05:30</div>
                                    <div className="text-xs text-gray-400">PM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">480</td>
                                <td className="py-4 px-6">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800/50">
                                        Delayed
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/10 rounded transition-colors" title="Update Status">
                                            <span className="material-symbols-outlined text-[20px]">update</span>
                                        </button>
                                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors" title="Edit">
                                            <span className="material-symbols-outlined text-[20px]">edit</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            {/* Row 5: Scheduled */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">flight</span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">JIG-051</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-2">
                                        <div className="size-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-[10px]" title="Azman Air">A</div>
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Azman Air</span>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">DUT → JED</td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>13 Oct, 02:00</div>
                                    <div className="text-xs text-gray-400">AM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">
                                    <div>13 Oct, 08:00</div>
                                    <div className="text-xs text-gray-400">AM</div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300">500</td>
                                <td className="py-4 px-6">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50">
                                        Scheduled
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary/10 rounded transition-colors" title="Update Status">
                                            <span className="material-symbols-outlined text-[20px]">update</span>
                                        </button>
                                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors" title="Edit">
                                            <span className="material-symbols-outlined text-[20px]">edit</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            {/* Pagination */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">Showing <span className="font-medium text-gray-900 dark:text-white">1</span> to <span className="font-medium text-gray-900 dark:text-white">5</span> of <span className="font-medium text-gray-900 dark:text-white">42</span> results</p>
                <div className="flex items-center gap-2">
                    <button className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" disabled>
                        <span className="material-symbols-outlined text-sm">chevron_left</span>
                    </button>
                    <button className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Flights;
