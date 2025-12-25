import React, { useState } from 'react';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { toast } from 'sonner';
import Spinner from '../../components/ui/Spinner';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);
    const { settings, updateSettings } = useSiteSettings();

    const tabs = [
        { id: 'general', label: 'General', icon: 'tune' },
        { id: 'security', label: 'Security', icon: 'security' },
        { id: 'notifications', label: 'Notifications', icon: 'notifications' },
        { id: 'team', label: 'Team', icon: 'groups' },
    ];

    const handleRegistrationToggle = () => {
        const newStatus = !settings.registrationOpen;
        updateSettings({ registrationOpen: newStatus });
        toast.success(`Registration is now ${newStatus ? 'OPEN' : 'CLOSED'}`);
    };

    const handleUpdatesTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        updateSettings({ updatesText: e.target.value });
    };

    return (
        <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-5xl mx-auto w-full">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">Settings</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage your account preferences and board configurations.</p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 mb-8">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                            activeTab === tab.id
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                        }`}
                    >
                        <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="space-y-6">
                {/* General Settings */}
                {activeTab === 'general' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Profile Card */}
                        <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Board Profile</h2>
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                <div className="relative group">
                                    <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-600 group-hover:border-primary transition-colors cursor-pointer">
                                        <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC69dBfS2VHOu5S-GZTG4QWsa2HGsyPNGVyB0BKxZHhghbkQMlVcQ_xRLiFGIxf-gA-7vo2IZkvlXHpIcdf39tuNqsdMCmh8y5MKt2rLLVD4Uvq-_S8O7g1E1zOCchMaempbOgpoSHky48bDio0n5K8rE0wLDIWyYG1QaRajxtMJ7NFljeIFthmUCGWPUrJrVVlm8GQQq95ren5cZ5K8opB9d1ezDaKtXhCxamVXeJApt1OffuIQivOq5HGrNK4c4d0qJWthxMAWwZX')" }}></div>
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="material-symbols-outlined text-white">edit</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Board Name</label>
                                        <input type="text" defaultValue="Jigawa State Muslim Pilgrims Welfare Board" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Official Email</label>
                                        <input type="email" defaultValue="admin@jigawapilgrims.gov.ng" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* App Configuration */}
                        <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Hajj Operation Config</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Current Hajj Year</label>
                                    <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary">
                                        <option>2024</option>
                                        <option>2025</option>
                                        <option>2023</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Registration Status</label>
                                    <div className={`flex items-center gap-3 p-3 border rounded-lg transition-colors ${settings.registrationOpen ? 'border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-800' : 'border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-800'}`}>
                                        <div className={`w-3 h-3 rounded-full ${settings.registrationOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {settings.registrationOpen ? 'Active (Open for Intending Pilgrims)' : 'Closed (Registration Suspended)'}
                                        </span>
                                        <button 
                                            onClick={handleRegistrationToggle}
                                            className="ml-auto text-sm text-primary font-bold hover:underline"
                                        >
                                            {settings.registrationOpen ? 'Close Portal' : 'Open Portal'}
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Latest Updates Text</label>
                                    <p className="text-xs text-gray-500">This text appears in the scrolling ticker on the home page.</p>
                                    <textarea 
                                        rows={3}
                                        value={settings.updatesText}
                                        onChange={handleUpdatesTextChange}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Security Settings */}
                {activeTab === 'security' && (
                     <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Password & Authentication</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage how you log in and secure your account.</p>
                            
                            <div className="space-y-4 max-w-xl">
                                <button className="flex items-center justify-between w-full p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-gray-400">key</span>
                                        <div className="text-left">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">Change Password</p>
                                            <p className="text-xs text-gray-500">Last updated 3 months ago</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                                </button>
                                 <button className="flex items-center justify-between w-full p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-gray-400">phonelink_lock</span>
                                        <div className="text-left">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                                            <p className="text-xs text-green-600 font-medium">Enabled</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                                </button>
                            </div>
                        </div>
                     </div>
                )}

                {/* Notifications Settings */}
                {activeTab === 'notifications' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                         <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Alert Preferences</h2>
                            
                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">New Pilgrim Registrations</p>
                                        <p className="text-xs text-gray-500">Receive an email when a new pilgrim registers via the portal.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                                    </label>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">Payment Confirmations</p>
                                        <p className="text-xs text-gray-500">Get notified for every successful payment transaction.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                                    </label>
                                </div>
                                <div className="flex items-center justify-between py-3">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">System Updates</p>
                                        <p className="text-xs text-gray-500">Important system maintenance and feature updates.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="mt-8 flex justify-end gap-3">
                <button className="px-6 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Discard Changes</button>
                <button 
                  className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
                  disabled={loading}
                  onClick={() => {
                      setLoading(true);
                      setTimeout(() => {
                          setLoading(false);
                          toast.success("Settings saved successfully!");
                      }, 1000);
                  }}
                >
                  {loading ? (
                      <>
                        <Spinner size="sm" light />
                        Saving...
                      </>
                  ) : 'Save Changes'}
                </button>
            </div>
        </div>
    );
};

export default Settings;
