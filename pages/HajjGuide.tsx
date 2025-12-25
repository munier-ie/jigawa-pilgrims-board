import React from 'react';

const HajjGuide: React.FC = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <div className="w-full bg-white dark:bg-background-dark py-12 px-4 md:px-10 border-b border-[#f0f5f3] dark:border-[#2a4036]">
        <div className="max-w-[960px] mx-auto flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit">
              <span className="material-symbols-outlined text-primary text-sm">school</span>
              <span className="text-primary text-xs font-bold uppercase tracking-wide">Educational Resource</span>
            </div>
            <h1 className="text-text-main dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
              Pilgrim's Guide to Hajj
            </h1>
            <p className="text-text-sub dark:text-gray-300 text-lg font-normal leading-relaxed max-w-xl">
              A comprehensive educational resource to guide you through your spiritual journey, from pre-departure preparations in Jigawa to the sacred rites of Hajj in the Holy Land.
            </p>
            <div className="flex gap-4 mt-4">
              <button className="h-12 px-6 bg-primary text-white rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2">
                <span className="material-symbols-outlined">download</span>
                Download PDF Guide
              </button>
              <button className="h-12 px-6 border border-gray-200 dark:border-gray-600 dark:text-white rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center gap-2">
                <span className="material-symbols-outlined">play_circle</span>
                Watch Tutorials
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-2xl overflow-hidden relative bg-gray-100 dark:bg-gray-800 shadow-xl">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5N23u-plIoPm4NO3Spu5pFDd-dRsZfhqUUlXEPjOG6qcr1f8dW4L5NQiC-jXLf5ZBOAaDfG4TzdT5ZL8-uxuO2G1vKdLg8ezEX4ImL6lQ9W0WxDMf7qDnkV2ByvzmpB4qyOxR2rkPX6wI8OppdxGpwXiG6xoydr-nD4qmIQbTX_5mryCUj-hutXYfECHm5a4DyPPy5CHL64zxfO6S0rmw91M46qHIR9qS6oyzAvUxZvSVLD9chJi6M2zQhDd4FF4ZfrxX1KCn1UL3" alt="Pilgrims" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Pre-Departure Essentials */}
      <div className="w-full max-w-[960px] px-4 md:px-10 py-12">
        <h2 className="text-text-main dark:text-white text-2xl font-bold leading-tight mb-8 flex items-center gap-3">
          <span className="flex items-center justify-center size-8 rounded-full bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-lg">flight_takeoff</span>
          </span>
          Pre-Departure Essentials
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="size-12 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
              <span className="material-symbols-outlined text-2xl">vaccines</span>
            </div>
            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">Vaccination & Health</h3>
            <ul className="space-y-3 text-text-sub dark:text-gray-300">
              {['Yellow Fever Card (Must be valid)', 'COVID-19 Vaccination Certificate', 'Meningitis Vaccine (ACYW135)'].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-lg mt-0.5">check_circle</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="size-12 rounded-full bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4">
              <span className="material-symbols-outlined text-2xl">luggage</span>
            </div>
            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">Luggage Policy</h3>
            <div className="flex gap-4 items-center mb-4">
              <div className="flex-1 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg text-center">
                <p className="text-xs text-gray-500 uppercase font-semibold">Main Bag</p>
                <p className="text-xl font-black text-text-main dark:text-white">32kg</p>
              </div>
              <div className="flex-1 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg text-center">
                <p className="text-xs text-gray-500 uppercase font-semibold">Hand Luggage</p>
                <p className="text-xl font-black text-text-main dark:text-white">8kg</p>
              </div>
            </div>
            <p className="text-sm text-text-sub dark:text-gray-300">
              Prohibited items: sharp objects in hand luggage, flammable liquids, and unmarked food items.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="w-full bg-white dark:bg-surface-dark py-12 px-4 md:px-10">
        <div className="max-w-[960px] mx-auto">
          <h2 className="text-text-main dark:text-white text-2xl font-bold leading-tight mb-8 text-center">The Hajj Timeline</h2>
          <div className="grid grid-cols-[40px_1fr] gap-x-4 md:gap-x-8 px-2 md:px-16">
            {[
              { icon: 'flight_takeoff', title: 'Departure from Nigeria', sub: 'Jigawa to Saudi Arabia', desc: 'Ensure you arrive at the Dutse International Airport 4 hours before departure time for screening.', active: true },
              { icon: 'mosque', title: 'Arrival & Ihram', sub: 'Jeddah/Madinah & Miqat', desc: 'Prepare for Ihram before crossing the Miqat boundary. State your intention (Niyyah) for Hajj or Umrah.' },
              { icon: 'all_inclusive', title: 'Umrah Rites', sub: 'Tawaf & Sa\'i', desc: 'Perform Tawaf (7 times around Kaaba) and Sa\'i (7 times between Safa and Marwa).' },
              { icon: 'landscape', title: 'The Days of Hajj', sub: '8th - 12th Dhul-Hijjah', tags: ['Mina', 'Arafat', 'Muzdalifah', 'Jamarat'] },
              { icon: 'flight_land', title: 'Return Home', sub: 'Farewell Tawaf & Departure', last: true }
            ].map((step, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-1 pt-1">
                  <div className={`size-10 rounded-full ${step.active ? 'bg-primary text-white' : 'bg-white dark:bg-gray-800 border-2 border-primary text-primary'} flex items-center justify-center shadow-md z-10`}>
                    <span className="material-symbols-outlined text-[20px]">{step.icon}</span>
                  </div>
                  {!step.last && <div className="w-[2px] bg-gray-200 dark:bg-gray-700 h-full grow my-2"></div>}
                </div>
                <div className="flex flex-col pb-8">
                  <p className="text-text-main dark:text-white text-lg font-bold leading-normal">{step.title}</p>
                  <p className="text-text-sub dark:text-gray-400 text-base font-normal mb-2">{step.sub}</p>
                  {step.desc && (
                    <div className={`${step.active ? 'bg-background-light dark:bg-background-dark p-3 rounded-lg border border-gray-100 dark:border-gray-700' : ''} text-sm text-gray-600 dark:text-gray-300`}>
                      {step.desc}
                    </div>
                  )}
                  {step.tags && (
                    <div className="flex gap-2 flex-wrap">
                      {step.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs font-medium dark:text-gray-200">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Rites Accordion */}
      <div className="w-full max-w-[960px] px-4 md:px-10 py-16">
        <h2 className="text-text-main dark:text-white text-2xl font-bold leading-tight mb-8">Detailed Rites Guide</h2>
        <div className="flex flex-col gap-4">
          {[
            { num: 1, title: 'Ihram (The Sacred State)', content: 'Ihram is the sacred state a Muslim must enter in order to perform the Hajj. It involves specific clothing and prohibitions.' },
            { num: 2, title: 'Tawaf (Circumambulation)', content: 'Circling the Kaaba seven times in a counterclockwise direction. The first three circuits are performed at a hurried pace, followed by four at a more leisurely pace.' },
            { num: 3, title: 'Day of Arafat (9th Dhul-Hijjah)', content: 'The pinnacle of Hajj. Pilgrims gather at Mount Arafat to pray and repent. Staying at Arafat until sunset is mandatory; missing this invalidates the Hajj.' },
            { num: 4, title: 'Jamarat (Stoning of the Devil)', content: 'Pilgrims throw seven pebbles at the three pillars (Jamarat) in Mina, symbolizing the rejection of Satan\'s temptations.' },
          ].map((rite) => (
            <details key={rite.num} className="group bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all duration-300 open:shadow-md">
              <summary className="flex items-center justify-between p-5 cursor-pointer bg-white dark:bg-surface-dark group-hover:bg-gray-50 dark:group-hover:bg-gray-800 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary font-bold text-lg">{rite.num}</span>
                  <span className="text-lg font-bold text-text-main dark:text-white">{rite.title}</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 transition-transform duration-300 group-open:rotate-180">expand_more</span>
              </summary>
              <div className="p-6 pt-0 border-t border-transparent group-open:border-gray-100 dark:group-open:border-gray-700 text-text-sub dark:text-gray-300">
                <p>{rite.content}</p>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Video Tutorial Section */}
      <div className="w-full bg-[#0f231b] text-white py-16 px-4 md:px-10">
        <div className="max-w-[960px] mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold leading-tight mb-2">Visual Learning</h2>
              <p className="text-gray-400">Watch step-by-step video guides.</p>
            </div>
            <a href="#" className="text-primary hover:text-green-400 text-sm font-bold flex items-center gap-1">
              View all videos <span className="material-symbols-outlined text-base">arrow_forward</span>
            </a>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="group relative rounded-xl overflow-hidden aspect-video bg-gray-800 cursor-pointer">
              <img className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdBz6hd9rk6BIExMR7D9Q_ZBXwF0Q4bb8wEPR7zxniuK9HF6UquUi062xUUPNOevsGu2ItAZeZdM4WPDNiFO24upt_NArVXiMheisUZOR1VtKNwYdR4aDepKMi9g3ekdQ_LcbV3CqNU8M_cxtWRUsTqePvsur2ZBW5ijTnMUVLJbEqWCzTBIKDCev9uOTDxD0VeDC1uZt-3AMyvbH8R3m6hfpvNzzzlmWwKRjFQ5nszTDCL2d47PZ4FB7nuzoSuXmbKd3pUL15SJju" alt="Thumbnail" />
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <div className="size-14 rounded-full bg-primary/90 text-white flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl ml-1">play_arrow</span>
                </div>
                <h3 className="font-bold text-lg text-center px-4">How to wear the Ihram</h3>
              </div>
            </div>
            <div className="group relative rounded-xl overflow-hidden aspect-video bg-gray-800 cursor-pointer">
              <img className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdLxhAyp98utsIPgwrYKdncR4Xqkj6fnlw4FYd6ORM9Ej_dJCwrNsTDcMuk84xCSI2BhmKQre6YSSXMu_LZCVOlNME36vRAtUuwvreDZUzoQDrk9cXkJ2SqLNqUnkPIGdM9GBTwpbz0R_mCSYnSV-h2ffV6mwQGLR9Py0SCJnOTXjkojo5jlvfsiVCCFqSr1PjIBcUvJuoIpypnlhKqUaQu3miBzxHiH6q06gTXSthhhiLKxenFu1Cyl3-6xiXmkRXTBwe5n_p-ATV" alt="Thumbnail" />
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <div className="size-14 rounded-full bg-primary/90 text-white flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl ml-1">play_arrow</span>
                </div>
                <h3 className="font-bold text-lg text-center px-4">Performing Sa'i Correctly</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HajjGuide;