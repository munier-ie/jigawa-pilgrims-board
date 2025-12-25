import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Hero */}
      <section className="relative flex min-h-[400px] flex-col items-center justify-center p-4 lg:p-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Hajj Pilgrims" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQIWGUOGaF-Avr5FpceB23_QwSeprdIVt_tQVJwJnKDv2LFRNQMqfAO0rguDrh8UNSfFfswYBhNPBUkeoQ4i4JKoQPyG7fztGyo1EBiq50K78Hvca9_V7KR63uBTaA-Z6iYZvKM7CRXUlPzVIIvpQb7gtdswSRsTyTZrTbVB1OQDIxc9Rx_jRXtMSCH3zgUtr6Ls509hhvIsylxfyD5e9po52aqtpLhTv-u3pVK7jifIA0QD5qaOYycDfelXdpE1yVwdzis54DXX48" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40"></div>
        </div>
        <div className="relative z-10 flex flex-col gap-4 text-center max-w-4xl px-4 animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-green-400 text-xs font-bold uppercase tracking-wider w-fit mx-auto backdrop-blur-md">
            Official Board Information
          </span>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            About The Board
          </h1>
          <h2 className="text-gray-100 text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Serving the Guests of Allah with Integrity, Transparency, and Excellence since our establishment. Ensuring a seamless spiritual journey for all Jigawa State pilgrims.
          </h2>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative px-6 py-16 lg:px-40 bg-surface-light dark:bg-surface-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.03] pointer-events-none">
          <img className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBTWxL7ekpLwcb-5-0qJd7BAP4Y_rzUgy88wwyzlMUJri0GOAR0Z3dX-csX5nZZ8mM_9fSs-ZE1zhhanEZ_Qm3u27FS15a-jQ_kVRjrgFUtPS6KwWtBGt5cw0a9Ky5UfK-gVSuLjoO-aUa-jn9ssk6f7uqWFi5nShcmNsEwIOSIdt7bnP0HPLELGsjjgBWB1-w35PTuobiLGFqR9V1sh6z9YlE6vxpm8WhhoX_yMv92BXmTWkLowWXx9G3S_8hyP9MzkcH9mRFiOXo" alt="watermark" />
        </div>
        <div className="max-w-[960px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center">
            <h2 className="text-text-main dark:text-white text-3xl font-bold leading-tight tracking-tight">Our Mission & Vision</h2>
            <p className="text-text-sub dark:text-gray-400 text-base max-w-2xl mx-auto">Guided by the principles of Islam, we strive to elevate the standard of Hajj operations in Nigeria.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4 rounded-xl border border-[#dbe6db] dark:border-white/10 bg-white dark:bg-white/5 p-6 hover:shadow-lg transition-shadow group">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">flag</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-text-main dark:text-white text-xl font-bold">Our Mission</h3>
                <p className="text-text-sub dark:text-gray-300 text-sm leading-relaxed">To provide seamless Hajj operations ensuring pilgrim comfort through dedication, transparency, and the continuous improvement of our welfare services.</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl border border-[#dbe6db] dark:border-white/10 bg-white dark:bg-white/5 p-6 hover:shadow-lg transition-shadow group">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">visibility</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-text-main dark:text-white text-xl font-bold">Our Vision</h3>
                <p className="text-text-sub dark:text-gray-300 text-sm leading-relaxed">To be the leading Pilgrims Welfare Board in Nigeria, setting global standards for pilgrim care, logistics, and spiritual guidance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statutory Functions */}
      <section className="px-6 py-16 lg:px-40 bg-background-light dark:bg-background-dark">
        <div className="max-w-[960px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#dbe6db] dark:border-white/10 pb-4">
            <div className="flex flex-col gap-2">
              <h2 className="text-text-main dark:text-white text-3xl font-bold">Statutory Functions</h2>
              <p className="text-text-sub dark:text-gray-400">Services we provide to ensure a successful Hajj.</p>
            </div>
            <a href="#" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
              View Service Details <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: 'badge', title: 'Visa Processing', desc: 'Complete handling of Hajj visa documentation and issuance with Saudi authorities.' },
              { icon: 'hotel', title: 'Accommodation', desc: 'Securing comfortable and accessible lodging in Makkah and Madinah close to holy sites.' },
              { icon: 'restaurant', title: 'Feeding & Welfare', desc: 'Provision of healthy meals and general welfare support throughout the pilgrimage.' },
              { icon: 'flight_takeoff', title: 'Airlift Logistics', desc: 'Coordination of flight schedules and baggage handling for departure and return.' },
              { icon: 'school', title: 'Orientation', desc: 'Pre-departure enlightenment programs to educate pilgrims on Hajj rites and regulations.' },
              { icon: 'health_and_safety', title: 'Medical Support', desc: 'Access to medical teams and facilities to ensure the health safety of all pilgrims.' },
            ].map((item, i) => (
              <div key={i} className="bg-surface-light dark:bg-surface-dark p-6 rounded-lg border border-[#dbe6db] dark:border-white/10 flex flex-col gap-4">
                <span className="material-symbols-outlined text-primary text-4xl">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-lg text-text-main dark:text-white">{item.title}</h3>
                  <p className="text-sm text-text-sub dark:text-gray-400 mt-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="px-6 py-16 lg:px-40 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-[960px] mx-auto grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="text-text-main dark:text-white text-3xl font-bold mb-4">Our History</h2>
              <p className="text-text-sub dark:text-gray-400 mb-6">A journey of dedication. From our establishment in the early 90s to our modern digital transformation.</p>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdn9oXeoU83nnryk50RY3GDe1W9N1kkaZwk5sbQ8vCCKEukLe-kz1b80UQwdmJRRl38QmL9-mi8TALKTcS2WYUayValncw3sENSKw6B6iycnjE3H40WU4uA6zZ-l78Fpgy4gy_1R79842WDB0X0ei50UEgljjwCiPQFIKs4WgRPqzfBKxVTbRyrMm3wxRQh5Mm03Zua5c6rqzz-a0Byuwx3GyoGjPCxeICrOM9DzycEO1vYDMgfLdBR6pzDlwY2b2PiBCpI8YqnsaF" alt="Architecture" className="rounded-lg shadow-md w-full h-48 object-cover" />
            </div>
          </div>
          <div className="lg:col-span-2 bg-white dark:bg-white/5 rounded-xl p-6 border border-[#dbe6db] dark:border-white/10">
            <div className="grid grid-cols-[40px_1fr] gap-x-4">
              {[
                { year: '1992', title: 'Board Establishment', desc: 'The Jigawa State Pilgrims Welfare Board was officially established following the creation of Jigawa State.' },
                { year: '1993', title: 'First Successful Operation', desc: 'Successfully organized and executed the first independent Hajj operation for the state\'s pilgrims.' },
                { year: '2005', title: 'Secretariat Expansion', desc: 'Moved to the permanent secretariat in Dutse, enhancing administrative capacity.' },
                { year: '2023', title: 'Digital Transformation', desc: 'Launch of the e-Hajj portal to streamline registration, payments, and information dissemination.' },
              ].map((item, i, arr) => (
                <React.Fragment key={i}>
                  <div className="flex flex-col items-center pt-2">
                    <div className={`size-3 rounded-full outline outline-4 outline-white dark:outline-surface-dark ${i === arr.length - 1 ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                    {i !== arr.length - 1 && <div className="w-0.5 bg-gray-200 dark:bg-white/10 h-full grow my-2"></div>}
                  </div>
                  <div className={`flex flex-col ${i !== arr.length - 1 ? 'pb-8' : ''}`}>
                    <span className={`${i === 0 || i === arr.length -1 ? 'text-primary' : 'text-text-sub dark:text-gray-500'} font-bold text-sm`}>{item.year}</span>
                    <h3 className="text-text-main dark:text-white text-lg font-bold">{item.title}</h3>
                    <p className="text-text-sub dark:text-gray-400 mt-1">{item.desc}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;