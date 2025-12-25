import React from 'react';

const News: React.FC = () => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Heading */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8 md:mb-12">
        <div className="max-w-2xl">
          <h1 className="text-text-main dark:text-white text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-3">
            Latest Updates from the Board
          </h1>
          <p className="text-text-sub dark:text-gray-400 text-base md:text-lg font-normal leading-relaxed">
            Stay informed with the latest news, official announcements, and essential guidelines for the Hajj pilgrimage.
          </p>
        </div>
        <button className="shrink-0 flex items-center gap-2 text-primary font-bold text-sm hover:underline">
          <span>View Archive</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </div>

      {/* Featured Article */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-[#2a4a3c] mb-12 group cursor-pointer hover:shadow-md transition-shadow">
        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-3/5 h-64 lg:h-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAhacGE71Q4XneVhaQQ4bM-UqDNeSyP6tCvzB-2hxhptX-xitH7yHihGq5MgI20cRDuSRw-y8v_VmKJIRDcZoZ8eP9L1hTd0gd1VOL78R6ehxf1_ChVcUxfQdwOohk-vKRwu6E1uh_8hb3J3nPsJEYyQBrLDmhljY_v3iBRxBYmpxpyincZXjGYRkjpR2o1gN7bzQke6uaveIWTY-kbYQB92VkzZ_JYHieU25K6M_TUdE3yOzw5IHHBS3Y4gMcMGY3Pb6IHRM4brJu')" }}></div>
            <div className="absolute top-4 left-4">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">Featured</span>
            </div>
          </div>
          <div className="w-full lg:w-2/5 p-6 md:p-8 lg:p-10 flex flex-col justify-center gap-4 md:gap-6 bg-white dark:bg-surface-dark">
            <div className="flex items-center gap-2 text-xs font-medium text-text-sub dark:text-gray-400 uppercase tracking-wide">
              <span className="material-symbols-outlined text-sm">campaign</span>
              <span>Official Announcement</span>
            </div>
            <h2 className="text-text-main dark:text-white text-2xl md:text-3xl font-black leading-tight group-hover:text-primary transition-colors">
              2024 Hajj Registration Guidelines Released
            </h2>
            <p className="text-text-sub dark:text-gray-400 text-sm md:text-base leading-relaxed line-clamp-3">
              Everything intended pilgrims need to know about the new digital registration process, including payment deadlines, required documentation, and biometric capture schedules for the upcoming Hajj season.
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs font-medium text-text-sub dark:text-gray-400">Published 2 hours ago</span>
              <button className="flex items-center justify-center h-10 px-5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-colors">
                Read Full Article
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-3 mb-8 pb-2 border-b border-gray-100 dark:border-[#2a4a3c]">
        {['All News', 'Official Press Releases', 'Safety Alerts', 'Health Tips', 'Events'].map((filter, i) => (
          <button key={i} className={`h-9 px-4 rounded-full border text-sm font-medium transition-colors ${i === 0 ? 'bg-primary text-white border-transparent' : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-[#2a4a3c] text-text-sub dark:text-gray-400 hover:text-primary hover:border-primary'}`}>
            {filter}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {[
          { title: "Vaccination Schedule for Intending Pilgrims", date: "Oct 24, 2024", read: "3 min read", tag: "Health Tip", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtqAMe-5e03pF2fp02xAGpfkjUnM_9L4qbjjr5t3hGyrOD33ewibK2YZ3b4MjjI_k4C_L-xW2UF-SDMBkuIQb-7ZOlmZjLKavS3XK8heDXK_-81aBj05qQ_yl0DAGG5FoNxopJD3xW6LQ7ffyYSTYEevhQSw2b2i1XvL62DnCoMyMbdEyn38ddQ40ZSS9fSFby-LmMA6qr4S1SXIw1zy5CGW8hbZVE9wyGRnlhxdnNBj_AH7L57PW6PuKQOejfNsT6lfwrvFEv_NQ9", color: "blue" },
          { title: "Important Luggage Restrictions for Flight AH204", date: "Oct 23, 2024", read: "2 min read", tag: "Safety Alert", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRvvRBAtClkugutJ3MRXswHCkW9LOL3_-LWm6g804y7839S2x_YOTWug4roPNpmYCBLjTUmjjJcjtOquPpyGfa_H5Jxmmgu1AnqsQPm7VR6oybanhvaKumaFsnmjm7E6jwdQBqk53EfsOOWqpTpotrqVyXFm9O9xNI_NjbVgzjDH5vQsZExqmvUnysVRrXzZKkAOlrA0I13TEOdSwMohglcl3SURst0b3mGOsYEU84etPOPW0slooDSO4-1fGf_ZdqwUbHHZgiig_E", color: "red" },
          { title: "Governor Visits Hajj Camp to Inspect Facilities", date: "Oct 22, 2024", read: "5 min read", tag: "Press Release", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBifZXSdv5UMJtWNdXNsX03TUE6vBvDQgZRjPzAodw94iPl7HQYW4T7mPcf9ePkUnx6dXTMRugcTAbp6aGJk6kHaRDTmPORr2dz2bJ5wpSfaM6POKF7znIH7FUjdv-DTSbjFLZWxsmTb1kDK6ZfvgTCW971BRyJ7wWzfcCtOIYOlrCT7J_nVs4EnDOhV4zJDn0RALtHfkeVM9PPy15tLikzg7p_rFMT5tHfYMBLWitBWvKxoujAbdwD-C1cj5FmOszBu4m4W6NyI6Z_", color: "purple" },
        ].map((item, i) => (
          <article key={i} className="flex flex-col bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group border border-transparent dark:border-[#2a4a3c]">
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${item.img}')` }}></div>
              <div className="absolute top-3 right-3">
                <span className={`bg-${item.color}-100 text-${item.color}-800 dark:bg-${item.color}-900/40 dark:text-${item.color}-200 text-xs font-bold px-2.5 py-1 rounded-md`}>{item.tag}</span>
              </div>
            </div>
            <div className="flex flex-col flex-1 p-5 gap-3">
              <div className="flex items-center gap-2 text-xs text-text-sub dark:text-gray-400">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                <span>{item.date}</span>
                <span className="mx-1">•</span>
                <span>{item.read}</span>
              </div>
              <h3 className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors line-clamp-2">
                {item.title}
              </h3>
              <p className="text-sm text-text-sub dark:text-gray-400 line-clamp-2 mb-2">
                Detailed information regarding the headline provided above for the pilgrims.
              </p>
              <a href="#" className="mt-auto inline-flex items-center text-sm font-semibold text-primary hover:underline">
                Read more <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-surface-dark border border-gray-200 dark:border-[#2a4a3c] rounded-lg text-text-main dark:text-white font-semibold hover:bg-gray-50 dark:hover:bg-[#1e3a2f] transition-colors">
          <span>Load More News</span>
          <span className="material-symbols-outlined text-lg">expand_more</span>
        </button>
      </div>

      {/* Newsletter */}
      <div className="mt-20 relative overflow-hidden bg-[#0f231b] rounded-2xl p-8 md:p-16 text-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#008550 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="size-16 bg-primary/20 rounded-full flex items-center justify-center mb-6 text-primary">
            <span className="material-symbols-outlined text-3xl">mail</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-8">
            Subscribe to our newsletter to receive real-time updates on Hajj schedules, safety alerts, and health guidelines directly to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row w-full max-w-md gap-3" onSubmit={(e) => e.preventDefault()}>
            <input className="flex-1 h-12 rounded-lg bg-white/10 border border-white/10 text-white placeholder:text-gray-400 px-4 focus:ring-2 focus:ring-primary focus:bg-white/20 outline-none transition-all" type="email" placeholder="Enter your email address" />
            <button className="h-12 px-6 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors" type="button">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default News;