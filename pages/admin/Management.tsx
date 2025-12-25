import React from 'react';

const Management = () => {
    return (
        <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-10 py-6 md:py-8 flex flex-col gap-6">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm">
                <a className="text-[#618961] dark:text-[#8ba88b] font-medium hover:underline" href="/admin/dashboard">Dashboard</a>
                <span className="text-[#618961] dark:text-[#8ba88b] material-symbols-outlined text-[16px]">chevron_right</span>
                <span className="text-[#111811] dark:text-white font-medium">Management Team</span>
            </nav>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex flex-col gap-2 max-w-2xl">
                    <h1 className="text-[#111811] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Executive Management Team</h1>
                    <p className="text-[#618961] dark:text-[#a0c4a0] text-base font-normal">Manage the profiles, roles, and hierarchy of the board members visible to the public.</p>
                </div>
                <button className="flex items-center gap-2 bg-primary hover:bg-[#0fd60f] text-[#102210] px-5 py-3 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 whitespace-nowrap">
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Add New Member
                </button>
            </div>
            {/* Toolbar: Search & Filters */}
            <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-gray-200 dark:border-gray-800 p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
                {/* Search */}
                <div className="w-full md:w-96">
                    <label className="relative block w-full">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#618961] dark:text-[#8ba88b]">
                            <span className="material-symbols-outlined">search</span>
                        </span>
                        <input className="block w-full rounded-lg bg-[#f0f4f0] dark:bg-[#233523] border-transparent focus:border-primary focus:bg-white dark:focus:bg-[#1f331f] focus:ring-0 text-[#111811] dark:text-white placeholder-[#618961] dark:placeholder-[#8ba88b] py-2.5 pl-10 pr-4 text-sm font-medium transition-colors" placeholder="Search by name, role, or ID..." type="text" />
                    </label>
                </div>
                {/* Chips / Filters */}
                <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                    <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111811] dark:bg-white text-white dark:text-[#111811] text-sm font-bold transition-colors">
                        <span>All Roles</span>
                    </button>
                    <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                        <span>Executive Secretary</span>
                    </button>
                    <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                        <span>Directors</span>
                    </button>
                    <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                        <span>Board Members</span>
                    </button>
                </div>
            </div>
            {/* Management Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {/* Card 1: Executive Secretary */}
                <div className="group relative flex flex-col bg-white dark:bg-[#182e18] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all p-6 items-center text-center">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[#618961] cursor-grab active:cursor-grabbing">drag_indicator</span>
                    </div>
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-[#f0f4f0] dark:border-[#233523]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8QOkCj9s3EE84NqqGsi9lJjynfZi3pB8d7ItNuiejGkU6D0ACmMSxGO-0upOwJ46HwgKBC6vsCBUStC1Va3Zm5ydfroGh5qhjjghAb1dtznppy4eLAzdNi9tvdFqH56haAzsFptHpT0R-E5IblR3_rt9Sl5_dkwO9hptPuZIJvdkLuCB5SiBU5-dWOVfH1OXUQHYawBZEkxBL8XPPKagKzZ1ueKA3ghzSKRG74dROxk6vHG7NYWdzQ5JIIt09Gyf3xWi8sHybPYjV')" }}></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full border-2 border-white dark:border-[#182e18] flex items-center justify-center" title="Active">
                            <span className="material-symbols-outlined text-[14px] text-background-dark font-bold">check</span>
                        </div>
                    </div>
                    <h3 className="text-[#111811] dark:text-white text-lg font-bold mb-1">Alhaji Yusuf Ahmad</h3>
                    <p className="text-primary font-semibold text-xs uppercase tracking-wider mb-2">Executive Secretary</p>
                    <p className="text-[#618961] dark:text-[#a0c4a0] text-sm mb-6 line-clamp-2">Responsible for overall administration and strategic direction of the board.</p>
                    <div className="w-full grid grid-cols-2 gap-3 mt-auto">
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Edit
                        </button>
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                            Delete
                        </button>
                    </div>
                </div>
                {/* Card 2: Director of Operations */}
                <div className="group relative flex flex-col bg-white dark:bg-[#182e18] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all p-6 items-center text-center">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[#618961] cursor-grab active:cursor-grabbing">drag_indicator</span>
                    </div>
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-[#f0f4f0] dark:border-[#233523]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBc8BlrL9aDx9YlcnH2ugaaloFI-NQ9flE54NmYIyRln8tPPd02dcl3vubBrektui3r_t_gCcfpOWj1QSW-i-PRwzR_gJyaEzOUo91w1q3LqDGHrmSr9g2HoZiHgRhOz8o3e0rlD1dgTNRjwYp7H68XjwUFtfz3dD6Xd6dKuKsAgNd3YPNnUnyK5zNpE_VgE7SXAwTi8gB4-wF0iee8xtYvspGBY9PoUi0LDR1DYP5iL_TDUY8kHkpc-LpfRA5blj0mI1cFUlfl6bjU')" }}></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full border-2 border-white dark:border-[#182e18] flex items-center justify-center" title="Active">
                            <span className="material-symbols-outlined text-[14px] text-background-dark font-bold">check</span>
                        </div>
                    </div>
                    <h3 className="text-[#111811] dark:text-white text-lg font-bold mb-1">Hajiya Fatima Sani</h3>
                    <p className="text-[#618961] dark:text-[#8ba88b] font-semibold text-xs uppercase tracking-wider mb-2">Director of Operations</p>
                    <p className="text-[#618961] dark:text-[#a0c4a0] text-sm mb-6 line-clamp-2">Oversees logistical planning and execution for Hajj exercises.</p>
                    <div className="w-full grid grid-cols-2 gap-3 mt-auto">
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Edit
                        </button>
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                            Delete
                        </button>
                    </div>
                </div>
                {/* Card 3: Director of Finance */}
                <div className="group relative flex flex-col bg-white dark:bg-[#182e18] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all p-6 items-center text-center">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[#618961] cursor-grab active:cursor-grabbing">drag_indicator</span>
                    </div>
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-[#f0f4f0] dark:border-[#233523]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAP-OWws3UeWO922oEoR0nTR7yAmj5hvcjkE0zOeTubjX1XD571qNk6KWhTHVJKm8GjkLIAocGSKfKnNLyJVSqZVSBJa4LZn7isx7_HwRooVw3QdoilLJjyi1AxFauMFki5MNoa9IFBfk1kwLTu6xGPBVEkQaWdKoft3A8Ttsr9fWn-Bp2DEFw6AUQGYO_zLsJQ1pF44J78kgmL1LNpqFPxWUuEJRbUNqws1rtrem-wtsisw5sK1tFQU64Qrn1lI31XgDciksqFiz2O')" }}></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-gray-400 rounded-full border-2 border-white dark:border-[#182e18] flex items-center justify-center" title="On Leave">
                            <span className="material-symbols-outlined text-[14px] text-white font-bold">pause</span>
                        </div>
                    </div>
                    <h3 className="text-[#111811] dark:text-white text-lg font-bold mb-1">Dr. Ibrahim Musa</h3>
                    <p className="text-[#618961] dark:text-[#8ba88b] font-semibold text-xs uppercase tracking-wider mb-2">Director of Finance</p>
                    <p className="text-[#618961] dark:text-[#a0c4a0] text-sm mb-6 line-clamp-2">Manages budgeting, pilgrim deposits, and financial reporting.</p>
                    <div className="w-full grid grid-cols-2 gap-3 mt-auto">
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Edit
                        </button>
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                            Delete
                        </button>
                    </div>
                </div>
                {/* Card 4: Board Member */}
                <div className="group relative flex flex-col bg-white dark:bg-[#182e18] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all p-6 items-center text-center">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[#618961] cursor-grab active:cursor-grabbing">drag_indicator</span>
                    </div>
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-[#f0f4f0] dark:border-[#233523]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9rDJXgpg6RMrVwNmFQPzpHNbi4trbkEsFaOYjXfCkUDLdS3Fi1d56nb5XVVtlYj6_YDi0sl0ief6KmlL5EAl2dvMKPXDjwjd7SOrcpwyPdCZz5t4ynN3vmRSj5Mm8CyLJEp4zD-DF7I9sAbbevAEA0IxyLx8oXdYA-G-Xm9m2kT-B2uM-2NtqzC9ttYiBLOwPLfb98TN_Ss_H8b2gBWmeIxr7HjCsmVeRXMII2jxZ-jT85s8GAFk5XD2S8QZTYuNySkSNBuXF8t3c')" }}></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full border-2 border-white dark:border-[#182e18] flex items-center justify-center" title="Active">
                            <span className="material-symbols-outlined text-[14px] text-background-dark font-bold">check</span>
                        </div>
                    </div>
                    <h3 className="text-[#111811] dark:text-white text-lg font-bold mb-1">Malam Aminu Kano</h3>
                    <p className="text-[#618961] dark:text-[#8ba88b] font-semibold text-xs uppercase tracking-wider mb-2">Board Member</p>
                    <p className="text-[#618961] dark:text-[#a0c4a0] text-sm mb-6 line-clamp-2">Represents Dutse Zone interests in the welfare board.</p>
                    <div className="w-full grid grid-cols-2 gap-3 mt-auto">
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Edit
                        </button>
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                            Delete
                        </button>
                    </div>
                </div>
                 {/* Card 5: Welfare Officer */}
                 <div className="group relative flex flex-col bg-white dark:bg-[#182e18] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all p-6 items-center text-center">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[#618961] cursor-grab active:cursor-grabbing">drag_indicator</span>
                    </div>
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-[#f0f4f0] dark:border-[#233523]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJGf_439w80nsS-xy8LeAXz90TcdlFiOLEVP26P6rHI3jIjAybTaDzHLn0VyU8-tkc5G8Ohy9zdIGdnU7suQ7yiebwYI9P1Gvr53iIMnYdQWYxvoor6l3bH4PmlbhdsW3v0SieRvtd-3gtL6SdCImcIJPWJozRkPcZMIUzdas8goj1XoMYtYlLzEuTxfjFrWNYoz9wawjH1852mRIyI85ltGeppf9tvs6CqneKd--WkgKhesHGext96vatewBmfqhinUo8dG2jtx_t')" }}></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full border-2 border-white dark:border-[#182e18] flex items-center justify-center" title="Active">
                            <span className="material-symbols-outlined text-[14px] text-background-dark font-bold">check</span>
                        </div>
                    </div>
                    <h3 className="text-[#111811] dark:text-white text-lg font-bold mb-1">Mr. Usman Bello</h3>
                    <p className="text-[#618961] dark:text-[#8ba88b] font-semibold text-xs uppercase tracking-wider mb-2">Welfare Officer</p>
                    <p className="text-[#618961] dark:text-[#a0c4a0] text-sm mb-6 line-clamp-2">Ensures accommodation and feeding standards are met.</p>
                    <div className="w-full grid grid-cols-2 gap-3 mt-auto">
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg bg-[#f0f4f0] dark:bg-[#233523] hover:bg-gray-200 dark:hover:bg-[#2f422f] text-[#111811] dark:text-white text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Edit
                        </button>
                        <button className="flex items-center justify-center gap-2 h-9 rounded-lg border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium transition-colors">
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                            Delete
                        </button>
                    </div>
                </div>
                {/* Card 6: Add New Placeholder */}
                <button className="group flex flex-col items-center justify-center bg-transparent border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl min-h-[300px] hover:border-primary/50 hover:bg-gray-50 dark:hover:bg-[#1a2e1a]/30 transition-all cursor-pointer">
                    <div className="h-16 w-16 rounded-full bg-[#f0f4f0] dark:bg-[#233523] group-hover:bg-white dark:group-hover:bg-[#2f422f] flex items-center justify-center mb-4 transition-colors">
                        <span className="material-symbols-outlined text-4xl text-[#618961] dark:text-[#8ba88b] group-hover:text-primary transition-colors">add</span>
                    </div>
                    <span className="text-[#111811] dark:text-white font-bold text-lg">Add New Profile</span>
                    <span className="text-[#618961] dark:text-[#8ba88b] text-sm mt-1">Click to create a new member</span>
                </button>
            </div>
            {/* Pagination / Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-gray-200 dark:border-gray-800 pt-6">
                <p className="text-sm text-[#618961] dark:text-[#8ba88b]">Showing <span className="font-bold text-[#111811] dark:text-white">1-5</span> of <span className="font-bold text-[#111811] dark:text-white">12</span> members</p>
                <div className="flex gap-2">
                    <button className="px-3 py-2 rounded-lg bg-white dark:bg-[#1a2e1a] border border-gray-200 dark:border-gray-800 text-[#111811] dark:text-white disabled:opacity-50 hover:bg-[#f0f4f0] dark:hover:bg-[#233523] text-sm font-medium transition-colors" disabled>Previous</button>
                    <button className="px-3 py-2 rounded-lg bg-white dark:bg-[#1a2e1a] border border-gray-200 dark:border-gray-800 text-[#111811] dark:text-white hover:bg-[#f0f4f0] dark:hover:bg-[#233523] text-sm font-medium transition-colors">Next</button>
                </div>
            </div>
        </div>
    );
};

export default Management;
