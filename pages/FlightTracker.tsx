import React, { useState, useMemo } from 'react';

const FlightTracker: React.FC = () => {
  // Generate realistic mock data for 45 flights
  const allFlights = useMemo(() => {
    const carriers = ["Max Air", "Azman Air", "FlyNas"];
    const destinations = ["Madinah", "Jeddah"];
    const statuses = ["Departed", "Scheduled", "Boarding", "Delayed", "Landed"];
    
    return Array.from({ length: 45 }, (_, i) => {
      // Logic to make data look realistic (earlier flights are departed, later are scheduled)
      const isPast = i < 28; 
      const carrier = carriers[i % 3];
      const destination = destinations[i % 2];
      
      // Randomize pilgrim counts
      const male = 200 + Math.floor(Math.random() * 100);
      const female = 200 + Math.floor(Math.random() * 100);
      const official = Math.floor(Math.random() * 5) + 2;
      const totalPilgrims = male + female;
      
      // Date logic: increment date every 2 flights roughly
      const day = 1 + Math.floor(i / 2);
      const dateStr = `${String(day).padStart(2, '0')}/06/2024`;

      // Status logic
      let status = "Scheduled";
      if (isPast) status = "Departed";
      if (i === 28) status = "Boarding";
      if (i === 29) status = "Delayed";

      return {
        sn: i + 1,
        date: dateStr,
        carrier: carrier,
        flightNo: carrier === "Max Air" ? `NGL ${1000 + i}` : (carrier === "Azman Air" ? `AZM ${2000 + i}` : `XY ${3000 + i}`),
        airport: "Dutse Int'l",
        state: "Jigawa",
        time: `${String(Math.floor(Math.random() * 14) + 6).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
        pilgrims: totalPilgrims,
        destination: destination,
        official: official,
        gender: { m: male, f: female },
        total: totalPilgrims + official,
        status: status
      };
    });
  }, []);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = allFlights.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(allFlights.length / itemsPerPage);

  const handlePrev = () => {
    if (currentPage > 1) {
        setCurrentPage(prev => prev - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
        setCurrentPage(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calculate totals for summary cards based on ALL data
  const totalPilgrimsLifted = allFlights.filter(f => f.status === 'Departed' || f.status === 'Landed').reduce((acc, curr) => acc + curr.total, 0);
  const remainingPilgrims = 2500 - totalPilgrimsLifted; // Assuming 2500 total allocation

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 text-center md:text-left md:flex md:items-end md:justify-between border-b border-gray-200 dark:border-gray-700 pb-6">
          <div>
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Operations</span>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              Flight Schedule & <span className="text-primary">Manifest Updates</span>
            </h1>
            <p className="mt-3 text-slate-600 dark:text-gray-400 max-w-2xl">
              Official departure records and scheduled airlift operations for the 2024 Hajj Exercise.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
             <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                <span className="material-symbols-outlined animate-pulse">broadcast_on_home</span>
                Live Updates
             </div>
          </div>
        </div>

        {/* Flight Table */}
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col min-h-[600px]">
          <div className="overflow-x-auto flex-grow">
            <table className="w-full whitespace-nowrap text-sm text-left">
              <thead className="bg-gray-50 dark:bg-gray-800 text-slate-600 dark:text-gray-300 font-bold uppercase tracking-wider text-xs border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4">S/N</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Carrier / Flight</th>
                  <th className="px-6 py-4">Route</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4 text-center bg-gray-100 dark:bg-gray-700/50 border-x border-gray-200 dark:border-gray-600">Pilgrims</th>
                  <th className="px-6 py-4 text-center">Officials</th>
                  <th className="px-6 py-4 text-center bg-gray-100 dark:bg-gray-700/50 border-x border-gray-200 dark:border-gray-600">Gender Breakdown</th>
                  <th className="px-6 py-4 text-right">Total Boarded</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {currentItems.map((flight) => (
                  <tr key={flight.sn} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-500">{String(flight.sn).padStart(3, '0')}</td>
                    <td className="px-6 py-4 font-bold text-slate-700 dark:text-white">{flight.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-white">{flight.carrier}</span>
                        <span className="text-xs text-slate-500 font-mono">{flight.flightNo}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-900 dark:text-white font-medium">{flight.airport}, {flight.state}</span>
                        <span className="text-xs text-primary flex items-center gap-1">
                          <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                          {flight.destination}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-600 dark:text-gray-300">{flight.time}</td>
                    <td className="px-6 py-4 text-center font-bold text-slate-800 dark:text-white bg-gray-50/50 dark:bg-white/5 border-x border-gray-100 dark:border-gray-800">
                      {flight.pilgrims}
                    </td>
                    <td className="px-6 py-4 text-center text-slate-600 dark:text-gray-400">
                      {flight.official}
                    </td>
                    <td className="px-6 py-4 bg-gray-50/50 dark:bg-white/5 border-x border-gray-100 dark:border-gray-800">
                      <div className="flex items-center justify-center gap-4">
                         <div className="flex items-center gap-1" title="Male">
                            <span className="size-2 rounded-full bg-blue-500"></span>
                            <span className="text-slate-700 dark:text-gray-300 font-medium">{flight.gender.m}</span>
                         </div>
                         <div className="h-4 w-px bg-gray-300 dark:bg-gray-600"></div>
                         <div className="flex items-center gap-1" title="Female">
                            <span className="size-2 rounded-full bg-pink-500"></span>
                            <span className="text-slate-700 dark:text-gray-300 font-medium">{flight.gender.f}</span>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <span className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold">
                          {flight.total}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
                            flight.status === 'Departed' || flight.status === 'Landed'
                            ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800' 
                            : flight.status === 'Boarding'
                            ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800 animate-pulse'
                            : flight.status === 'Delayed'
                            ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800'
                            : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800'
                        }`}>
                           <span className={`size-1.5 rounded-full ${flight.status === 'Departed' || flight.status === 'Landed' ? 'bg-green-600' : flight.status === 'Delayed' ? 'bg-red-500' : 'bg-amber-600'}`}></span>
                           {flight.status}
                        </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Footer */}
          <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                 
                 <div className="text-sm text-slate-500 dark:text-gray-400">
                    Showing <span className="font-bold text-slate-900 dark:text-white">{indexOfFirstItem + 1}</span> to <span className="font-bold text-slate-900 dark:text-white">{Math.min(indexOfLastItem, allFlights.length)}</span> of <span className="font-bold text-slate-900 dark:text-white">{allFlights.length}</span> operations
                 </div>

                 <div className="flex items-center gap-2">
                    <button 
                        onClick={handlePrev}
                        disabled={currentPage === 1}
                        className="px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-600 text-sm font-medium text-slate-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                    >
                        <span className="material-symbols-outlined text-sm">chevron_left</span>
                        Prev
                    </button>
                    
                    {/* Simple Page Indicator */}
                    <div className="hidden sm:flex items-center gap-1 px-2">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                             <button
                                key={page}
                                onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                                    currentPage === page 
                                    ? 'bg-primary text-white' 
                                    : 'text-slate-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                             >
                                 {page}
                             </button>
                        ))}
                    </div>

                    <button 
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-600 text-sm font-medium text-slate-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                    >
                        Next
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </button>
                 </div>

             </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center gap-4">
               <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">flight_takeoff</span>
               </div>
               <div>
                  <p className="text-slate-500 dark:text-gray-400 text-xs font-bold uppercase">Total Flights</p>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{allFlights.length}</h3>
               </div>
            </div>
            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center gap-4">
               <div className="size-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined">group</span>
               </div>
               <div>
                  <p className="text-slate-500 dark:text-gray-400 text-xs font-bold uppercase">Pilgrims Airlifted</p>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{totalPilgrimsLifted.toLocaleString()}</h3>
               </div>
            </div>
            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center gap-4">
               <div className="size-12 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600">
                  <span className="material-symbols-outlined">pending_actions</span>
               </div>
               <div>
                  <p className="text-slate-500 dark:text-gray-400 text-xs font-bold uppercase">Remaining Allocation</p>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{remainingPilgrims > 0 ? remainingPilgrims.toLocaleString() : 0}</h3>
               </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default FlightTracker;