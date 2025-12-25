import React from 'react';

const Dashboard = () => {
    return (
        <div className="flex flex-1 flex-col p-6 lg:p-8">
            {/* Page Heading & Actions */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Hajj 2024 Operations</h3>
                    <p className="text-slate-500 dark:text-slate-400">Real-time overview of pilgrim status and logistics.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                        Oct 2023 - Present
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-slate-900 shadow-sm hover:bg-primary-dark transition-colors">
                        <span className="material-symbols-outlined text-[20px]">download</span>
                        Export Report
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {/* Stat 1 */}
                <div className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a]">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                            <span className="material-symbols-outlined">groups</span>
                        </div>
                        <span className="flex items-center text-sm font-medium text-green-600 dark:text-green-400">
                            <span className="material-symbols-outlined text-base">trending_up</span>
                            +12%
                        </span>
                    </div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Pilgrims</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">2,450</p>
                </div>

                {/* Stat 2 */}
                <div className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a]">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                            <span className="material-symbols-outlined">check_circle</span>
                        </div>
                        <span className="flex items-center text-sm font-medium text-green-600 dark:text-green-400">
                            <span className="material-symbols-outlined text-base">trending_up</span>
                            +5%
                        </span>
                    </div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Successful Payments</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">₦450M</p>
                </div>

                {/* Stat 3 */}
                <div className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a]">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                            <span className="material-symbols-outlined">pending</span>
                        </div>
                        <span className="flex items-center text-sm font-medium text-red-600 dark:text-red-400">
                            <span className="material-symbols-outlined text-base">trending_down</span>
                            -2%
                        </span>
                    </div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Pending Payments</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">₦120M</p>
                </div>

                {/* Stat 4 */}
                <div className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a]">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                            <span className="material-symbols-outlined">flight</span>
                        </div>
                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Next: 2 days</span>
                    </div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Upcoming Flights</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">3</p>
                </div>
            </div>

            {/* Main Grid */}
            <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Chart Section (2/3) */}
                <div className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a] lg:col-span-2">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pilgrims by LGA</h3>
                        <button className="text-sm font-medium text-primary-dark hover:text-primary transition-colors">View All</button>
                    </div>
                    {/* CSS-only Bar Chart */}
                    <div className="flex h-64 w-full items-end justify-between gap-2 sm:gap-4 px-2">
                        {/* Bar 1 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[60%] group-hover:bg-primary/40 transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">320</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 truncate">Dutse</span>
                        </div>
                        {/* Bar 2 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[85%] group-hover:bg-primary transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">540</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-900 font-bold dark:text-white truncate">Hadejia</span>
                        </div>
                        {/* Bar 3 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[45%] group-hover:bg-primary/40 transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">210</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 truncate">Gumel</span>
                        </div>
                        {/* Bar 4 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[55%] group-hover:bg-primary/40 transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">290</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 truncate">Ringim</span>
                        </div>
                        {/* Bar 5 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[70%] group-hover:bg-primary/40 transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">380</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 truncate">Kazaure</span>
                        </div>
                        {/* Bar 6 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[30%] group-hover:bg-primary/40 transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">150</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 truncate">Birnin Kudu</span>
                        </div>
                        {/* Bar 7 */}
                        <div className="group relative flex h-full flex-1 flex-col justify-end gap-2">
                            <div className="relative w-full rounded-t-md bg-slate-100 dark:bg-slate-700 h-[40%] group-hover:bg-primary/40 transition-all duration-300">
                                <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white group-hover:block dark:bg-white dark:text-slate-900">190</div>
                            </div>
                            <span className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 truncate">Babura</span>
                        </div>
                    </div>
                </div>

                {/* Flight Status (1/3) */}
                <div className="flex flex-col rounded-xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a]">
                    <div className="border-b border-slate-100 p-6 dark:border-slate-800">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Flight Status</h3>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6">
                        {/* Flight Item 1 */}
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                                <span className="text-[10px] font-bold uppercase">Oct</span>
                                <span className="text-lg font-bold leading-none">24</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-bold text-slate-900 dark:text-white">JGW-001</h4>
                                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-green-700 dark:bg-green-900/40 dark:text-green-300">Departed</span>
                                </div>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Dutse -&gt; Jeddah</p>
                            </div>
                        </div>
                        {/* Flight Item 2 */}
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                                <span className="text-[10px] font-bold uppercase">Oct</span>
                                <span className="text-lg font-bold leading-none">28</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-bold text-slate-900 dark:text-white">JGW-002</h4>
                                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">Boarding</span>
                                </div>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Dutse -&gt; Medina</p>
                            </div>
                        </div>
                        {/* Flight Item 3 */}
                        <div className="flex items-center gap-4 opacity-70">
                            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                                <span className="text-[10px] font-bold uppercase">Nov</span>
                                <span className="text-lg font-bold leading-none">02</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-bold text-slate-900 dark:text-white">JGW-003</h4>
                                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-700 dark:text-slate-300">Scheduled</span>
                                </div>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Dutse -&gt; Jeddah</p>
                            </div>
                        </div>
                        <button className="mt-2 w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                            View Full Schedule
                        </button>
                    </div>
                </div>
            </div>

            {/* Management / Recent Activity Table */}
            <div className="rounded-xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-[#1a2e1a]">
                <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Management Team Overview</h3>
                    <div className="flex gap-2">
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
                            <span className="material-symbols-outlined text-[20px]">filter_list</span>
                        </button>
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-500 dark:text-slate-400">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-3" scope="col">Name</th>
                                <th className="px-6 py-3" scope="col">Role</th>
                                <th className="px-6 py-3" scope="col">Status</th>
                                <th className="px-6 py-3" scope="col">Last Active</th>
                                <th className="px-6 py-3" scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA1xh6ys9QP53zB26JyR-2szc4P-vW2zpbXa1Vl1pfGw_kpmRAZuE7sphLboJXp20bHuDsQLUs2mFGpz-gtEY5cymWn522cJlKQdHJws8bJwoFTRs2yDs-H2Slb3lLnw1jdd7npySudO0KXo84clVu6SjLj8tOg6acmgwZW97fRv_UMIk8Kent63Gu1EL3pSkN_CxhKhEKxyJXdJwVngiudlj-vkBhQPsluOHW2Q7eWvIvrDocAhOYWIERXHGxQPPwBV6cK8X9Btw_E')", backgroundSize: 'cover' }}></div>
                                        Dr. Ibrahim Suleiman
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">Executive Secretary</td>
                                <td className="whitespace-nowrap px-6 py-4">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                        Active
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">2 mins ago</td>
                                <td className="whitespace-nowrap px-6 py-4 text-primary-dark">Edit</td>
                            </tr>
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBCLH6WD8vg3r18Bw5bDReoRPZ-eLidOgAAsn_5f8GFAAajkgr6mT_Cybbn3mPKi6CWrLHkx55KiynAahxdS_BeTM_YeI2kA27ahH2S_I4sQ1IDqzCmhgihBDgfrexOT5YNpqoCnaEtfZ4HJpwDTIEYGkOabWfCXmuas2OgtonQFAHmQv2vvLeIO2IyCdWdgPi842um9dp9GEj8rJg7AjyC4mtHRljkUq4RnKOWQx6QaiPyk2_GoYHFlt-ZQbF8mPGGC2MrNjAwhq86')", backgroundSize: 'cover' }}></div>
                                        Fatima Aliyu
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">Head of Operations</td>
                                <td className="whitespace-nowrap px-6 py-4">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                        Active
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">1 hour ago</td>
                                <td className="whitespace-nowrap px-6 py-4 text-primary-dark">Edit</td>
                            </tr>
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuASDervuQASg2RpWTUEfKnEHGIAFggmj2x_zWFwI7VcuBpmC7e2FI9qXOZ47IPJvK-lEbE4m9be-V1hgWcIgF69v_LEk9slP1lE91By72q3v9AJPNQeEvknlpRQuxsdeSKRxeG_CskrFjdAJH-a4NJCunWitG89016K5BYgyaJOzM_awd4FUEk0Uw_ALdLuAO97eIOwQ_kNjhWlrrvsb48Y07VkM7QdzOPFngjaGPRxUggK1xzCRWeWavBtg9bKizpmQRAUaQlUEvxK')", backgroundSize: 'cover' }}></div>
                                        Usman Bello
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">Welfare Officer</td>
                                <td className="whitespace-nowrap px-6 py-4">
                                    <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                                        On Leave
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">3 days ago</td>
                                <td className="whitespace-nowrap px-6 py-4 text-primary-dark">Edit</td>
                            </tr>
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAlHlQa_cOvtmM1balHvpOYW1cdTlvKOCFHujAAp1GsJkmmqiWdZDrFv45-UPBduQAITaGgwjQHfDON8OHycrzo-QTXL7uMr3DPb4zAfrvXxJbPNZkJxQTm8dL5PHxaFpjDMTgsq3cKPxk27k8TYZXJ1pkBZU2jJIxlLLyLnvmOu1ikBi1VOD5KV6oQ33iPIK-lqfHCanej13SV3f_8idxTwTSe0pr49eO-AqB1PWEriaxGyP4TKC6VXffXRzvsoiTyUjp43wFLFrR')", backgroundSize: 'cover' }}></div>
                                        Amina Yusuf
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">Finance Coordinator</td>
                                <td className="whitespace-nowrap px-6 py-4">
                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                        Active
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">5 hours ago</td>
                                <td className="whitespace-nowrap px-6 py-4 text-primary-dark">Edit</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 dark:border-slate-800">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Showing 4 of 12 members</p>
                    <div className="flex gap-2">
                        <button className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-500 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">Previous</button>
                        <button className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
