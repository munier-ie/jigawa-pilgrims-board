import React, { useState } from 'react';
import { toast } from 'sonner';
import Spinner from '../../components/ui/Spinner';

const Payments = () => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [loading, setLoading] = useState(false);

    const handleRecordTransaction = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Transaction Recorded", {
                description: "The payment has been successfully logged."
            });
        }, 1000);
    };

    return (
        <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">Payments & Revenue</h1>
                    <p className="text-gray-500 dark:text-gray-400">Monitor financial transactions and pilgrim payment status.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1a2e1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[20px]">download</span>
                        Export Report
                    </button>
                    <button 
                        onClick={handleRecordTransaction}
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <Spinner size="sm" light />
                                <span>Recording...</span>
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined text-[20px]">add_card</span>
                                Record Transaction
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-[#1a2e1a] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-green-600 dark:text-green-400">payments</span>
                        </div>
                        <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                            +12.5%
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Revenue</p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">₦485.2M</h3>
                </div>

                <div className="bg-white dark:bg-[#1a2e1a] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">receipt_long</span>
                        </div>
                        <span className="flex items-center text-xs font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full">
                            New: 12
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Transactions</p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">1,450</h3>
                </div>

                <div className="bg-white dark:bg-[#1a2e1a] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400">pending</span>
                        </div>
                        <span className="flex items-center text-xs font-medium text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-full">
                            Action Req
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Pending Payments</p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">₦42.5M</h3>
                </div>

                <div className="bg-white dark:bg-[#1a2e1a] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-red-600 dark:text-red-400">money_off</span>
                        </div>
                        <span className="flex items-center text-xs font-medium text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full">
                            -2.4%
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Refunds Processed</p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">₦1.2M</h3>
                </div>
            </div>

            {/* Filters & Toolbar */}
            <div className="bg-white dark:bg-[#1a2e1a] p-4 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
                <div className="relative w-full md:w-96">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                    <input 
                        type="text" 
                        placeholder="Search by Reference, Name or ID..." 
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    <select className="px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                        <option>All Statuses</option>
                        <option>Completed</option>
                        <option>Pending</option>
                        <option>Failed</option>
                    </select>
                    <input 
                        type="date" 
                        className="px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                </div>
            </div>

            {/* Recent Transactions Table */}
            <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-800/50">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-500 dark:text-gray-400">Reference ID</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 dark:text-gray-400">Pilgrim</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 dark:text-gray-400">Date</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 dark:text-gray-400">Amount</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 dark:text-gray-400">Status</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 dark:text-gray-400 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {/* Row 1 */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <td className="px-6 py-4 font-mono text-gray-600 dark:text-gray-300">#TRX-8859</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                            AH
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">Ahmed Hassan</p>
                                            <p className="text-xs text-gray-500">Dutse LGA</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Dec 24, 2024</td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">₦2,500,000</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                        Completed
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                            {/* Row 2 */}
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <td className="px-6 py-4 font-mono text-gray-600 dark:text-gray-300">#TRX-8860</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                                            FY
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">Fatima Yusuf</p>
                                            <p className="text-xs text-gray-500">Hadejia LGA</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Dec 24, 2024</td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">₦1,000,000</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                                        Pending
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                             {/* Row 3 */}
                             <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <td className="px-6 py-4 font-mono text-gray-600 dark:text-gray-300">#TRX-8861</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">
                                            MK
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">Musa Kabir</p>
                                            <p className="text-xs text-gray-500">Kazaure LGA</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Dec 23, 2024</td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">₦3,000,000</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                        Completed
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                              {/* Row 4 */}
                              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <td className="px-6 py-4 font-mono text-gray-600 dark:text-gray-300">#TRX-8858</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-xs">
                                            SA
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">Sani Abdullahi</p>
                                            <p className="text-xs text-gray-500">Gumel LGA</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Dec 22, 2024</td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">₦2,500,000</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                        Failed
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Showing <span className="font-medium">1-4</span> of <span className="font-medium">150</span> transactions</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payments;
