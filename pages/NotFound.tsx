import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <h1 className="text-6xl font-black text-primary mb-4 font-serif">404</h1>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link 
                to="/" 
                className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-white font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
            >
                <span className="material-symbols-outlined">home</span>
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
