import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../hooks/useSiteSettings';

const Home: React.FC = () => {
  const { settings } = useSiteSettings();
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#0f231b] min-h-[650px] flex items-center">
         {/* Background Image with Reduced Opacity */}
         <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center opacity-20 pointer-events-none"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADDAUG6kntpvFJEH9nGUjgVMQOkWkMc18tV-WMt1XX8R5BZS7n-Xhqo58usi1hDwgV00lVHYyy0bDAudzihs5xXNbl5CNmYwp_3KMio_J9Huw5xlLGOsBA30jGYp6klyqGsF1t08aS2gyaHS0nX1OieXdl_MXfO3xV6Z3B6_9pZab7PGBNkTsArdyoucUqjtVZKZHu7mbBfYZtz7LhmsK5gh2-UvDojZtnGFsIfEfqoK493bXQSaU8e8Nl-kx7pmLkZ6LGQ1Dld1tv')" }}
          ></div>
          
          {/* Subtle Gradient Overlay for Depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f231b] via-[#0f231b]/90 to-transparent"></div>

          <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
              
              {/* Left Content */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm w-fit">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-green-100 uppercase tracking-widest">Official Government Platform</span>
                </div>
                
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                  Jigawa State <span className="text-green-400">Muslim Pilgrims</span> Welfare Board
                </h1>
                
                <p className="text-lg text-gray-300 max-w-xl font-normal leading-relaxed">
                  A bold step towards modernizing Hajj operations, empowering pilgrims with digital ease, strengthening welfare services, and driving spiritual fulfillment across Jigawa State.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link to="/portal" className="h-14 px-8 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold transition-all shadow-lg hover:shadow-green-600/30 flex items-center gap-2 text-sm uppercase tracking-wide">
                    <span>Register for Hajj 2024</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                  <Link to="/guide" className="h-14 px-8 rounded-lg bg-white text-[#0f231b] hover:bg-gray-100 font-bold transition-all shadow-lg flex items-center gap-2 text-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-lg">play_arrow</span>
                    <span>Watch Overview</span>
                  </Link>
                </div>

                 {/* Stats Divider Line */}
                 <div className="w-full h-px bg-white/10 mt-8"></div>

                 {/* Stats Section */}
                 <div className="grid grid-cols-3 gap-8 pt-4">
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-green-400">27</h3>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Local Governments</p>
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-green-400">50K+</h3>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Pilgrims Served</p>
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-green-400">100%</h3>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Digital Process</p>
                    </div>
                 </div>
              </div>

              {/* Right Content - Floating Card */}
              <div className="w-full lg:w-[450px] relative">
                 {/* Decorative background blur behind card */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-500/10 blur-3xl rounded-full pointer-events-none"></div>
                 
                 <div className="relative bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-2 shadow-2xl">
                    <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#0c1c16]">
                       {/* Executive Image */}
                       <img 
                          src="/IMG-20251225-WA0056.jpg" 
                          alt="Director General" 
                          className="w-full h-full object-cover object-top"
                       />
                       
                       {/* Overlay Gradient on Image */}
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0c1c16] via-transparent to-transparent"></div>
                       
                       {/* Floating Badge */}
                       <div className="absolute top-4 right-4 size-14 bg-white rounded-full p-1 shadow-lg flex items-center justify-center">
                           <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCm9D0C0K3BnK7EalmYXdy27TjYwKU8Dm79ypjK199JIYGr6k0zSZ0J-k5_5HY_7FZBjyGhxZkDq3avskcRm8b01pEaorvUBuPprq9f1oE24utGYETGVLhL2uKw0WRYM-ZIpdmLf2GQaG8BVnNTQrP67ugxFee-iJ4fhQHL7nGp5qJY8PA_u7FC0L3u5Tejwgm2VgOUiLuXPtVySuf8m68VbpjxIVtcn8-eQw9rYm-sDlue7ta3LjwnyGqZnzMvgRX7peLrnK8FKei-')" }}></div>
                       </div>

                       {/* Text Content in Card */}
                       <div className="absolute bottom-0 left-0 w-full p-6 text-center">
                          <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-2">Director General</p>
                          <h3 className="font-serif text-2xl font-bold text-white">Alh. Ahmed Umar Labbo</h3>
                          <p className="text-white/60 text-xs mt-1">Jigawa State Muslim Pilgrims Welfare Board</p>
                          
                          <div className="mt-4 pt-4 border-t border-white/10 text-white/80 text-xs italic leading-relaxed">
                            "Welcome to the Jigawa State Hajj Digital Platform — a strategic initiative to modernize administration, empower our pilgrims, and ensure a seamless spiritual journey."
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

            </div>
          </div>
      </section>

      {/* Breaking News Ticker */}
      <div className="bg-white border-b border-gray-200 shadow-sm relative z-20">
        <div className="max-w-[1280px] mx-auto flex items-center">
          <div className="bg-primary text-white px-6 py-3 font-bold text-sm uppercase tracking-wider flex items-center gap-2 shrink-0 z-10 relative">
            <span className="material-symbols-outlined text-lg animate-pulse">campaign</span>
            <span>Updates</span>
            <div className="absolute top-0 right-[-12px] w-0 h-0 border-t-[44px] border-t-primary border-r-[12px] border-r-transparent"></div>
          </div>
          <div className="overflow-hidden flex-1 py-3 bg-white">
            <p className="text-sm font-medium text-text-main whitespace-nowrap animate-marquee pl-4">
              {settings.updatesText}
            </p>
          </div>

        </div>
      </div>

      <main className="bg-islamic-pattern bg-background-light dark:bg-background-dark py-16">
        {/* Quick Services Grid */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl font-bold text-text-main dark:text-white mb-3">Pilgrim Services</h3>
            <p className="text-text-sub dark:text-gray-400 max-w-2xl mx-auto">Access essential services immediately. Verify your status, check schedules, and prepare for your journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Service Cards */}
            {[
              { title: "Check Hajj Status", icon: "badge", desc: "Verify your registration details, payment confirmation, and allocation status instantly.", linkText: "Verify Now", link: "/portal" },
              { title: "Flight Schedule", icon: "flight_takeoff", desc: "View up-to-date departure and arrival times for all Jigawa State pilgrim flights.", linkText: "View Flights", link: "/news" },
              { title: "Download Guide", icon: "menu_book", desc: "Get the official digital handbook for Hajj rites, safety tips, and regulations.", linkText: "Download PDF", link: "/guide" },
            ].map((service, idx) => (
              <div key={idx} className="group bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-text-main dark:text-white mb-2">{service.title}</h4>
                <p className="text-text-sub dark:text-gray-400 text-sm mb-6 leading-relaxed">{service.desc}</p>
                <Link to={service.link} className="inline-flex items-center text-sm font-bold text-primary hover:text-primary-dark transition-colors">
                  {service.linkText} <span className="material-symbols-outlined text-sm ml-1">arrow_right_alt</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Strip */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-64 md:h-80">
            <div className="relative rounded-lg overflow-hidden group col-span-2 md:col-span-2 row-span-2 md:row-span-1 bg-gray-100">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCAp8stXRCyGiRahUE5SSxR4vDUC_j1HJ6rEjBUSkvdo10avihDwPZaXHNCHHOYvlOi2ZYhDgazqYTooPGR5PkQXNU-QIq_PFLBnKMnlxgTxAlkXEUOeH30vu9zMnTGfQnmvuRbIyXTZZhzNQX3TSVBC8O82r8rPRWUyNmck9a3uNJiarjlgtPSFRtrAKmipTOWleq_48SrdOqBCuAhB47uNEXLJRs8R1KNd1IZfgCOXO-qKDtyi5fHusCzNAVwVXb2rmMIxpHhv45o')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h4 className="text-white font-serif text-lg font-bold">Pilgrim Welfare</h4>
                <p className="text-gray-200 text-xs mt-1">First-class accommodation and transport services.</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group bg-gray-100">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhqoNBSzsgRNU35Q993Qm2IPB1jp2psSEvgTbb7Q7JFMk9FTly3wodXfEY28B4vSFjePxzpKWirqae-IJP6vrVHWND-At9AiYzKG7JtqHtG0pM9JyRPUJ_sxMF73E_LRY9m9WqRNDlo0Hhxwc4umhRWLH8b3NMzuAc5y99-kX3oRcFg0x1GohXI4pAFqDS6lS3xRX7OHZ-FOthgPWAi9Pyt8hjRPgrQrFVAF0AW-AfXb4wMg487g6gJQIWlMrVPRTp4KFpaTxGEmsi')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                <h4 className="text-white font-serif text-base font-bold">Flight Operations</h4>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group bg-gray-100">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD2iJeqdIgzg85uRbNcwYvRsiUs8H7TMVDvulCJuYehcnXT-5SGxZlq-4CN-cu596e8qN41V-J6Root26Ni02fqoNouc-4z0rlFYBlfE8neKQXR3EiQfraeyyt2LmvoHg4dtTz6tNxgjUOGoU9c_y61wGk-nQPwnDFIBSCg5DczOftan7qEI3-Uhsrj-1Id23TElOzuzW2CIpnHXfqcfY8NkAtFXoWW_M-p2mKvm-zJs_cLL2-JEayZnpk74N_71ulEKaowjSGwYPJ-')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                <h4 className="text-white font-serif text-base font-bold">Hajj Rites</h4>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;