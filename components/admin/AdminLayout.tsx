import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const AdminSidebar = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (isOpen: boolean) => void }) => {
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: 'dashboard', path: '/admin/dashboard' },
    { name: 'Pilgrims', icon: 'groups', path: '/admin/pilgrims' },
    { name: 'Flights', icon: 'flight_takeoff', path: '/admin/flights' },
    { name: 'Payments', icon: 'payments', path: '/admin/payments' }, // Note: Payments page not explicitly provided, but in sidebar HTML
    { name: 'Management', icon: 'badge', path: '/admin/management' },
    { name: 'Settings', icon: 'settings', path: '/admin/settings' }, // Note: Settings page not explicitly provided
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-gray-900/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2e1a] transition-transform duration-300 lg:static lg:transform-none ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 dark:border-slate-800 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary-dark">
            <span className="material-symbols-outlined text-3xl text-[#0b8a0b]">mosque</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-base font-bold leading-tight text-slate-900 dark:text-white">Jigawa Pilgrims</h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                    isActive 
                      ? 'bg-primary text-slate-900 shadow-sm' 
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className={`material-symbols-outlined ${({ isActive }: { isActive: boolean }) => isActive ? 'text-slate-900' : 'text-slate-400 group-hover:text-primary-dark dark:group-hover:text-primary'}`}>
                    {item.icon}
                  </span>
                  <span className="text-sm font-semibold">{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-slate-100 dark:border-slate-800 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-800 p-3">
             <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC69dBfS2VHOu5S-GZTG4QWsa2HGsyPNGVyB0BKxZHhghbkQMlVcQ_xRLiFGIxf-gA-7vo2IZkvlXHpIcdf39tuNqsdMCmh8y5MKt2rLLVD4Uvq-_S8O7g1E1zOCchMaempbOgpoSHky48bDio0n5K8rE0wLDIWyYG1QaRajxtMJ7NFljeIFthmUCGWPUrJrVVlm8GQQq95ren5cZ5K8opB9d1ezDaKtXhCxamVXeJApt1OffuIQivOq5HGrNK4c4d0qJWthxMAWwZX')", backgroundSize: 'cover' }}></div>
            <div className="overflow-hidden">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">Ahmed Musa</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">Super Admin</p>
            </div>
            <button 
                onClick={() => navigate('/admin/login')}
                className="ml-auto text-slate-400 hover:text-red-500"
            >
                <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark font-display">
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <main className="flex flex-1 flex-col overflow-y-auto bg-background-light dark:bg-background-dark">
        {/* Mobile Header */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#1a2e1a]/80 px-8 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="text-lg font-bold text-slate-900 dark:text-white">Jigawa Pilgrims</span>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="h-8 w-8 rounded-full bg-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC69dBfS2VHOu5S-GZTG4QWsa2HGsyPNGVyB0BKxZHhghbkQMlVcQ_xRLiFGIxf-gA-7vo2IZkvlXHpIcdf39tuNqsdMCmh8y5MKt2rLLVD4Uvq-_S8O7g1E1zOCchMaempbOgpoSHky48bDio0n5K8rE0wLDIWyYG1QaRajxtMJ7NFljeIFthmUCGWPUrJrVVlm8GQQq95ren5cZ5K8opB9d1ezDaKtXhCxamVXeJApt1OffuIQivOq5HGrNK4c4d0qJWthxMAWwZX')", backgroundSize: 'cover' }}></div>
          </div>
        </header>

        <div className="flex-1">
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
