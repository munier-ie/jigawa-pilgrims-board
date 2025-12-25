import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary dark:bg-background-dark text-white relative overflow-hidden">
      {/* Decorative Pattern Overlay */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
      
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 bg-contain bg-center bg-no-repeat bg-white rounded-full p-1" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBD8EqmaXDNdY9j-E9EPJoFwt6ucOQmmktyb483xYRKerOnYrNrIQjQ7k7fJH7NBCqoprS_BaQYqVcFm7trqO1v3L2WPO0txODyR9hj-HpcIn6E6NkIiRc2N9Dnc3MWhFEjUOg3h0AXOCrjl1wv3yUAeelZs81Q3cA9PVXGpFIP6F1s5GWiprU9k2qrvPuIuhF2jurxxuiVTlLbgZNJYqdJYJJ49EHXB8GcxO3WtcB3bTYKvCP6HnTO2jeCngwwsp5Dd2TZj4CHkSye')" }}
              ></div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-none">Jigawa State</span>
                <span className="text-xs text-white/80 uppercase">Muslim Pilgrims Welfare Board</span>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Block B, New Secretariat Complex,<br />
              Takur, Dutse,<br />
              Jigawa State, Nigeria.
            </p>
            <div className="flex gap-4">
              {['fb', 'x', 'ig'].map((social) => (
                <a key={social} href="#" className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <span className="font-bold text-sm uppercase">{social}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-serif font-bold text-lg mb-6 text-accent-gold">Quick Links</h5>
            <ul className="space-y-3">
              <li><Link to="/portal" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Portal Login</Link></li>
              <li><Link to="/portal" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Verify Status</Link></li>
              <li><Link to="/guide" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Download Guide</Link></li>
              <li><Link to="/news" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Latest News</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h5 className="font-serif font-bold text-lg mb-6 text-accent-gold">Information</h5>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">About the Board</Link></li>
              <li><a href="#" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Board Members</a></li>
              <li><a href="#" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Tenders & Procurement</a></li>
              <li><Link to="/contact" className="text-sm text-white/80 hover:text-white hover:underline decoration-accent-gold underline-offset-4 transition-all">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="font-serif font-bold text-lg mb-6 text-accent-gold">Stay Updated</h5>
            <p className="text-sm text-white/80 mb-4">Subscribe to receive official announcements directly.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                className="bg-white/10 border border-white/20 text-white text-sm rounded px-4 py-2 focus:outline-none focus:border-accent-gold placeholder-white/50" 
                placeholder="Email Address" 
              />
              <button type="submit" className="bg-accent-gold hover:bg-yellow-600 text-primary-dark font-bold text-sm py-2 px-4 rounded transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/60 text-center md:text-left">
            © 2024 Jigawa State Muslim Pilgrims Welfare Board. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/60 hover:text-white">Privacy Policy</a>
            <a href="#" className="text-xs text-white/60 hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;