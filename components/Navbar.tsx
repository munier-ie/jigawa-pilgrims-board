import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-primary' : 'text-text-main hover:text-primary';

  return (
    <header className="w-full bg-white dark:bg-background-dark border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logos Section */}
          <div className="flex-1 flex items-center justify-start gap-4">
            <Link to="/" className="flex items-center gap-2.5">
            {/* Nigerian Coat of Arms Placeholder */}
            <div 
              className="w-12 h-12 bg-contain bg-center bg-no-repeat" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCm9D0C0K3BnK7EalmYXdy27TjYwKU8Dm79ypjK199JIYGr6k0zSZ0J-k5_5HY_7FZBjyGhxZkDq3avskcRm8b01pEaorvUBuPprq9f1oE24utGYETGVLhL2uKw0WRYM-ZIpdmLf2GQaG8BVnNTQrP67ugxFee-iJ4fhQHL7nGp5qJY8PA_u7FC0L3u5Tejwgm2VgOUiLuXPtVySuf8m68VbpjxIVtcn8-eQw9rYm-sDlue7ta3LjwnyGqZnzMvgRX7peLrnK8FKei-')" }}
            ></div>
            <div className="hidden md:block w-px h-10 bg-gray-200"></div>
            {/* Text Logo */}
            <div className="flex flex-col">
              <h1 className="font-serif text-lg md:text-xl font-bold text-primary dark:text-white leading-tight">Jigawa State</h1>
              <span className="text-xs md:text-sm font-medium text-text-sub uppercase tracking-wider">Muslim Pilgrims Welfare Board</span>
            </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center justify-center gap-8">
            <Link className={`text-sm font-medium transition-colors ${isActive('/')}`} to="/">Home</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/about')}`} to="/about">About Us</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/management')}`} to="/management">Management</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/tracker')}`} to="/tracker">Flight Updates</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/guide')}`} to="/guide">Hajj Guide</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/news')}`} to="/news">News</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/portal')}`} to="/portal">Portal</Link>
            <Link className={`text-sm font-medium transition-colors ${isActive('/contact')}`} to="/contact">Contact</Link>
          </nav>

          {/* CTA Button */}
          <div className="flex-1 flex items-center justify-end gap-4">
            <Link to="/portal" className="hidden sm:flex items-center justify-center h-10 px-6 rounded bg-primary hover:bg-primary-dark text-white text-sm font-bold transition-colors shadow-sm">
              Login Portal
            </Link>
            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-text-main">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white dark:bg-background-dark border-b border-gray-100 dark:border-gray-800 p-4 flex flex-col gap-4 shadow-lg">
           <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/')}`} to="/">Home</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/about')}`} to="/about">About Us</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/management')}`} to="/management">Management</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/tracker')}`} to="/tracker">Flight Updates</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/guide')}`} to="/guide">Hajj Guide</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/news')}`} to="/news">News</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/portal')}`} to="/portal">Portal</Link>
            <Link onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium ${isActive('/contact')}`} to="/contact">Contact</Link>
            <Link onClick={() => setMobileMenuOpen(false)} to="/portal" className="flex items-center justify-center h-10 px-6 rounded bg-primary hover:bg-primary-dark text-white text-sm font-bold transition-colors shadow-sm">
              Login Portal
            </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;