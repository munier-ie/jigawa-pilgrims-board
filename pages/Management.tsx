import React from 'react';

const Management: React.FC = () => {
  return (
    <div className="relative flex flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <style>{`
        .geometric-watermark {
            background-color: transparent;
            background-image:  linear-gradient(30deg, #008550 12%, transparent 12.5%, transparent 87%, #008550 87.5%, #008550), linear-gradient(150deg, #008550 12%, transparent 12.5%, transparent 87%, #008550 87.5%, #008550), linear-gradient(30deg, #008550 12%, transparent 12.5%, transparent 87%, #008550 87.5%, #008550), linear-gradient(150deg, #008550 12%, transparent 12.5%, transparent 87%, #008550 87.5%, #008550), linear-gradient(60deg, #00855077 25%, transparent 25.5%, transparent 75%, #00855077 75%, #00855077), linear-gradient(60deg, #00855077 25%, transparent 25.5%, transparent 75%, #00855077 75%, #00855077);
            background-position: 0 0, 0 0, 40px 70px, 40px 70px, 0 0, 40px 70px;
            background-size: 80px 140px;
            opacity: 0.03;
        }
      `}</style>

      {/* Watermark Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 geometric-watermark"></div>

      <div className="py-16 sm:py-20 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-[#101815] dark:text-white relative inline-block">
              <span className="relative z-10">Board Leadership</span>
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-accent-gold rounded-full opacity-60"></span>
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our team combines decades of experience in public administration, religious guidance, and logistics management.
            </p>
          </div>
          
          {/* Grid Layout */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-10">
            
            {/* Card 1: Executive Secretary */}
            <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1a2c24] border-t-4 border-primary">
              <div className="aspect-[4/4] overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 flex items-end justify-center pb-6">
                  <button className="bg-white/90 text-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">View Bio</button>
                </div>
                <img alt="Portrait of Alhaji Ahmed Musa" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src="/IMG-20251225-WA0056.jpg" />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="font-serif text-xl font-bold text-[#101815] dark:text-white">Alhaji Ahmed Musa</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-primary">Director General</p>
                <div className="mt-4 h-px w-12 bg-accent-gold/40 mx-auto"></div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  Leading the strategic vision and day-to-day administration of the board with a focus on pilgrim welfare.
                </p>
              </div>
            </div>

            {/* Card 2: Director of Operations */}
            <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1a2c24] border-t-4 border-primary-dark">
              <div className="aspect-[4/4] overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 flex items-end justify-center pb-6">
                  <button className="bg-white/90 text-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">View Bio</button>
                </div>
                <img alt="Portrait of Hajiya Fatima Bello" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAikxm88ZuaqJu8Zvi9YIIOs5w70PPTkfDeKPCAzle5geRiWV5itDwXkF53qWbTuWCoS-ixKtTh7qe0mOjFPxg-2N54M7ZPOz3MqHPquXnA6XJdWkGtUkFL42l1FZH0HY8-kEXzhHsVmcEPJL_aDK4IKhAMUKIFokLmT2EYOmwqmnj6k1ZFYduze-ZYWZo8LEcZEccdnwIx5C5mOD39AjlzTACSVCP1mixIXRCKlRnnUVPR8o5ZlzBthaxGXgz5T9yY_k94cZP7dgl6" />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="font-serif text-xl font-bold text-[#101815] dark:text-white">Hajiya Fatima Bello</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-primary">Director of Operations</p>
                <div className="mt-4 h-px w-12 bg-accent-gold/40 mx-auto"></div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  Overseeing logistical planning, airlift schedules, and ground transport coordination in Saudi Arabia.
                </p>
              </div>
            </div>

            {/* Card 3: Director of Finance */}
            <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1a2c24] border-t-4 border-primary-dark">
              <div className="aspect-[4/4] overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 flex items-end justify-center pb-6">
                  <button className="bg-white/90 text-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">View Bio</button>
                </div>
                <img alt="Portrait of Dr. Ibrahim Yusuf" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAidncxWIW-IA3w_YduXZAiWJilwB_W8x108wlFESeN4iy7vWC-pezxxbcHEYcslqohf69G4qYV3eVg_0ir1heJwgvSDcWjCH79KS5gpw3U6TEXbpXmZHWsJm9mKSSh5b-LzaxKoHy3ndUZgWYgopPqPGuHewDe1eoZUa4onellXZdq_ullXDxdjUgx0hvnquEq-1KvHSq_grSf3s5CIE4RiZ1AzEB0lD4SpGkS0_GiQCfyCpTXfz91TCYTH2VgZOOlVzCT6nc9VQeq" />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="font-serif text-xl font-bold text-[#101815] dark:text-white">Dr. Ibrahim Yusuf</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-primary">Director of Finance & Admin</p>
                <div className="mt-4 h-px w-12 bg-accent-gold/40 mx-auto"></div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  Managing fiscal responsibility, budgeting for Hajj exercises, and administrative compliance.
                </p>
              </div>
            </div>

            {/* Card 4: PRO */}
            <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1a2c24] border-t-4 border-primary-dark">
              <div className="aspect-[4/4] overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 flex items-end justify-center pb-6">
                  <button className="bg-white/90 text-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">View Bio</button>
                </div>
                <img alt="Portrait of Mallam Sani Garba" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrbYc97fQ8cqqqhCUzyNCC-gBM5VtzAJjq64aG3xC0of6nBkG1ks8H-8skg4cgp2HfFy2j06d8JyMe0npnGVuWeLYvTKx5jbfJT5_QivkVeP5gaZxFtv46LWyBPnbZzzCOtGglCYCII0-tgC8ZItZtHnbxI64rrHrRe2DjghzI2pJhRhjqCSZ0dCEpAO34zcxkejJSob70tfhC6Uwkg4zcCJpDeIDbpn4m7vllEPKyR0QczTdgijCURu_1HSKw8GubV7NDisunuKKs" />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="font-serif text-xl font-bold text-[#101815] dark:text-white">Mallam Sani Garba</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-primary">Public Relations Officer</p>
                <div className="mt-4 h-px w-12 bg-accent-gold/40 mx-auto"></div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  Ensuring transparent communication with the public and managing media relations for the board.
                </p>
              </div>
            </div>

            {/* Card 5: Head of Welfare */}
            <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1a2c24] border-t-4 border-primary-dark">
              <div className="aspect-[4/4] overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 flex items-end justify-center pb-6">
                  <button className="bg-white/90 text-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">View Bio</button>
                </div>
                <img alt="Portrait of Alhaji Umar Farouk" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALxCzY3RrNElhPtogpFGPzRoC5ng9xquSogN5tT8CSKX4KGa7WM2i0RKOntLvWWEfNmabnYl5MMTUbnahyp7PLn5pNgETrSupsqgLqtzdwShDyVE6XjDxt0VBZXPzJGS8SuR9YquP6YT-mgmK8_wGUxexDbhTA_ucCe1KSZaQRoW9MAEW09nhF6vuQUt7x5dO2VHXszpzCUY_6Ygo68nO9-3_Z0jX1x2gbIq27F5ccpPSGnxRgtIKmnbtPvZLuVQSIJZLumxYevcmx" />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="font-serif text-xl font-bold text-[#101815] dark:text-white">Alhaji Umar Farouk</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-primary">Head of Welfare Services</p>
                <div className="mt-4 h-px w-12 bg-accent-gold/40 mx-auto"></div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  Dedicated to the comfort, health, and accommodation needs of all Jigawa state pilgrims.
                </p>
              </div>
            </div>

            {/* Join the Team / Call to Action Card */}
            <div className="group relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-primary/5 border-2 border-dashed border-primary/30 dark:bg-primary/10 transition-all duration-300 hover:bg-primary/10 dark:hover:bg-primary/20">
              <div className="flex flex-col items-center p-6 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-primary/20 text-primary mb-4">
                  <span className="material-symbols-outlined text-3xl">group_add</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#101815] dark:text-white">Join Our Mission</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 px-4">
                  We are always looking for dedicated individuals to assist in Hajj operations.
                </p>
                <a className="mt-6 text-sm font-bold text-primary hover:text-primary-dark flex items-center gap-1 group-hover:underline" href="#">
                  View Opportunities <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Vision Quote Section */}
      <div className="bg-background-light dark:bg-[#152e24] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="material-symbols-outlined text-4xl text-accent-gold mb-4">format_quote</span>
          <blockquote className="font-serif text-2xl font-medium italic leading-relaxed text-[#101815] dark:text-white md:text-3xl">
            "Our mandate is not just logistics; it is a spiritual trust. We ensure every pilgrim focuses on their worship while we handle the complexities of the journey."
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="h-0.5 w-8 bg-primary"></div>
            <cite className="not-italic font-semibold text-primary">Director General</cite>
            <div className="h-0.5 w-8 bg-primary"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Management;