import React from 'react';

const Pilgrims = () => {
    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-4 sm:p-6 lg:p-10">
            <div className="mx-auto max-w-7xl flex flex-col gap-6">
                {/* Breadcrumbs */}
                <div className="flex flex-wrap gap-2 text-sm">
                    <a className="text-[#618961] dark:text-[#8abf8a] font-medium hover:underline" href="/admin/dashboard">Dashboard</a>
                    <span className="text-[#618961] dark:text-[#8abf8a] font-medium">/</span>
                    <span className="text-[#111811] dark:text-white font-medium">Manage Pilgrims</span>
                </div>
                {/* Page Heading & Primary Action */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-[#111811] dark:text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Manage Pilgrims</h1>
                        <p className="text-[#618961] dark:text-[#8abf8a] text-base font-normal">View and manage all registered pilgrims for the upcoming Hajj.</p>
                    </div>
                    <button className="flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-[#0fd60f] text-black h-12 px-6 font-bold text-sm tracking-wide shadow-sm transition-all whitespace-nowrap">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        <span>Add New Pilgrim</span>
                    </button>
                </div>
                {/* Filter & Toolbar Card */}
                <div className="bg-white dark:bg-[#102210] rounded-xl shadow-sm border border-[#f0f4f0] dark:border-[#223322] p-4">
                    <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                        {/* Search */}
                        <div className="relative w-full lg:w-96">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-[#618961] dark:text-[#8abf8a]">search</span>
                            </div>
                            <input className="block w-full rounded-lg border-0 py-2.5 pl-10 text-[#111811] dark:text-white ring-1 ring-inset ring-gray-300 dark:ring-[#334433] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-[#f0f4f0] dark:bg-[#1a2e1a]" placeholder="Search by name, passport, or ID" type="text" />
                        </div>
                        {/* Filters & Secondary Actions */}
                        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                            <select className="block w-full sm:w-auto rounded-lg border-0 py-2.5 pl-3 pr-10 text-[#111811] dark:text-white ring-1 ring-inset ring-gray-300 dark:ring-[#334433] focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-white dark:bg-[#102210]">
                                <option>All LGAs</option>
                                <option>Dutse</option>
                                <option>Hadejia</option>
                                <option>Gumel</option>
                                <option>Kazaure</option>
                            </select>
                            <select className="block w-full sm:w-auto rounded-lg border-0 py-2.5 pl-3 pr-10 text-[#111811] dark:text-white ring-1 ring-inset ring-gray-300 dark:ring-[#334433] focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-white dark:bg-[#102210]">
                                <option>All Payment Status</option>
                                <option>Paid (Full)</option>
                                <option>Partial Payment</option>
                                <option>Pending</option>
                            </select>
                            <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-[#334433] bg-white dark:bg-[#1a2e1a] text-[#111811] dark:text-white hover:bg-gray-50 dark:hover:bg-[#223322] h-[42px] px-4 font-medium text-sm transition-colors ml-auto sm:ml-0">
                                <span className="material-symbols-outlined text-[18px]">download</span>
                                <span className="hidden sm:inline">Export Manifest</span>
                            </button>
                        </div>
                    </div>
                </div>
                {/* Data Table */}
                <div className="bg-white dark:bg-[#102210] rounded-xl shadow-sm border border-[#f0f4f0] dark:border-[#223322] overflow-hidden flex flex-col">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-[#f0f4f0] dark:divide-[#223322]">
                            <thead className="bg-[#f9fafb] dark:bg-[#1a2e1a]">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#618961] dark:text-[#8abf8a] uppercase tracking-wider" scope="col">Pilgrim Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#618961] dark:text-[#8abf8a] uppercase tracking-wider" scope="col">Passport No.</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#618961] dark:text-[#8abf8a] uppercase tracking-wider" scope="col">LGA</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#618961] dark:text-[#8abf8a] uppercase tracking-wider" scope="col">Payment Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#618961] dark:text-[#8abf8a] uppercase tracking-wider" scope="col">Flight Batch</th>
                                    <th className="relative px-6 py-4" scope="col">
                                        <span className="sr-only">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-[#102210] divide-y divide-[#f0f4f0] dark:divide-[#223322]">
                                {/* Row 1 */}
                                <tr className="hover:bg-[#fcfdfc] dark:hover:bg-[#152815] transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="size-8 rounded-full bg-primary/20 text-green-800 dark:text-green-400 flex items-center justify-center font-bold text-xs mr-3">
                                                IM
                                            </div>
                                            <div className="text-sm font-medium text-[#111811] dark:text-white">Ibrahim Musa</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#618961] dark:text-[#8abf8a]">A12345678</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white">Dutse</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:text-green-400">
                                            Paid Full
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white font-mono">JGW-001</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="View Details">
                                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                                            </button>
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {/* Row 2 */}
                                <tr className="bg-[#fcfdfc] dark:bg-[#122412] hover:bg-[#f6f8f6] dark:hover:bg-[#152815] transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="size-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 flex items-center justify-center font-bold text-xs mr-3">
                                                FA
                                            </div>
                                            <div className="text-sm font-medium text-[#111811] dark:text-white">Fatima Abdullahi</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#618961] dark:text-[#8abf8a]">B98765432</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white">Hadejia</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center rounded-full bg-yellow-100 dark:bg-yellow-900/30 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:text-yellow-400">
                                            Partial
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white font-mono">JGW-002</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="View Details">
                                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                                            </button>
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {/* Row 3 */}
                                <tr className="hover:bg-[#fcfdfc] dark:hover:bg-[#152815] transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="size-8 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-300 flex items-center justify-center font-bold text-xs mr-3">
                                                UY
                                            </div>
                                            <div className="text-sm font-medium text-[#111811] dark:text-white">Umar Yusuf</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#618961] dark:text-[#8abf8a]">C11223344</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white">Gumel</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:text-green-400">
                                            Paid Full
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white font-mono">JGW-001</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="View Details">
                                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                                            </button>
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {/* Row 4 */}
                                <tr className="bg-[#fcfdfc] dark:bg-[#122412] hover:bg-[#f6f8f6] dark:hover:bg-[#152815] transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="size-8 rounded-full bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-300 flex items-center justify-center font-bold text-xs mr-3">
                                                AS
                                            </div>
                                            <div className="text-sm font-medium text-[#111811] dark:text-white">Amina Sani</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#618961] dark:text-[#8abf8a]">D55667788</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white">Kazaure</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center rounded-full bg-red-100 dark:bg-red-900/30 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:text-red-400">
                                            Pending
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#618961] dark:text-[#8abf8a] italic">Not Assigned</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="View Details">
                                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                                            </button>
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {/* Row 5 */}
                                <tr className="hover:bg-[#fcfdfc] dark:hover:bg-[#152815] transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="size-8 rounded-full bg-primary/20 text-green-800 dark:text-green-400 flex items-center justify-center font-bold text-xs mr-3">
                                                MY
                                            </div>
                                            <div className="text-sm font-medium text-[#111811] dark:text-white">Musa Yahaya</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#618961] dark:text-[#8abf8a]">E99887766</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white">Dutse</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:text-green-400">
                                            Paid Full
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111811] dark:text-white font-mono">JGW-003</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="View Details">
                                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                                            </button>
                                            <button className="text-gray-400 hover:text-primary transition-colors" title="Edit">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pilgrims;
