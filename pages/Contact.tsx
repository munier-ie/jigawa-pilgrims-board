import React, { useState } from 'react';
import { toast } from 'sonner';
import Spinner from '../components/ui/Spinner';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate server request
    setTimeout(() => {
        setLoading(false);
        toast.success("Message sent successfully!", {
            description: "We will get back to you shortly."
        });
        // Reset form logic would go here
    }, 1500);
  };

  return (
    <div className="w-full py-12 px-4 md:px-10">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-6 text-text-main dark:text-white">Contact Information</h2>
            <div className="flex flex-col gap-4">
              {[
                { icon: "location_on", title: "Visit Us", desc: "Jigawa State Pilgrims Welfare Board, Hakimi Street, Dutse, Jigawa State, Nigeria" },
                { icon: "mail", title: "Email Us", desc: "info@jigawahajj.gov.ng", link: true },
                { icon: "call", title: "Call Support", desc: "+234 800 123 4567" },
              ].map((info, i) => (
                <div key={i} className="flex gap-4 bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-[#eef4f2] dark:border-gray-700">
                  <div className="text-primary flex items-center justify-center rounded-lg bg-[#f0f5f3] dark:bg-gray-800 shrink-0 size-12">
                    <span className="material-symbols-outlined">{info.icon}</span>
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <p className="text-text-main dark:text-white text-base font-bold leading-normal">{info.title}</p>
                    {info.link ? (
                      <a href={`mailto:${info.desc}`} className="text-text-sub dark:text-gray-400 text-sm font-normal leading-normal mt-1 hover:text-primary transition-colors">{info.desc}</a>
                    ) : (
                      <p className="text-text-sub dark:text-gray-400 text-sm font-normal leading-relaxed mt-1">{info.desc}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-[#eef4f2] dark:border-gray-700 p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6 text-text-main dark:text-white">Send a Message</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-main dark:text-white">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-text-sub text-[20px]">person</span>
                    </div>
                    <input required className="block w-full pl-10 rounded-lg border-gray-200 bg-background-light dark:bg-background-dark dark:border-gray-700 text-text-main dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3" placeholder="Enter your full name" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-main dark:text-white">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-text-sub text-[20px]">mail</span>
                    </div>
                    <input required className="block w-full pl-10 rounded-lg border-gray-200 bg-background-light dark:bg-background-dark dark:border-gray-700 text-text-main dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3" placeholder="you@example.com" type="email" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-main dark:text-white">Subject</label>
                <select className="block w-full rounded-lg border-gray-200 bg-background-light dark:bg-background-dark dark:border-gray-700 text-text-main dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3 px-4">
                  <option>General Inquiry</option>
                  <option>Hajj Registration Support</option>
                  <option>Payment Issues</option>
                  <option>Visa & Travel Documents</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-main dark:text-white">Message</label>
                <textarea required className="block w-full rounded-lg border-gray-200 bg-background-light dark:bg-background-dark dark:border-gray-700 text-text-main dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3 px-4" rows={4} placeholder="How can we help you?"></textarea>
              </div>
              <button 
                type="submit"
                disabled={loading} 
                className="w-full flex justify-center items-center gap-2 rounded-lg bg-primary py-3 px-4 text-sm font-bold text-white shadow-sm hover:bg-green-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                    <>
                        <Spinner size="sm" light />
                        Sending...
                    </>
                ) : (
                    <>
                        Send Message <span className="material-symbols-outlined text-[20px]">send</span>
                    </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="max-w-[1280px] mx-auto mt-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-primary">map</span>
          <h2 className="text-xl font-bold text-text-main dark:text-white">Find us on the map</h2>
        </div>
        <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-[#eef4f2] dark:border-gray-700 shadow-md bg-gray-200 relative">
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-background-dark -z-10">
            <span className="text-gray-400 flex flex-col items-center">
              <span className="material-symbols-outlined text-4xl mb-2">location_off</span>
              Loading Map...
            </span>
          </div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3905.808064408134!2d9.336423974152758!3d11.77708098843818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x110f63b2f567086d%3A0xc02377c8e9b8b0e8!2sDutse%2C%20Jigawa!5e0!3m2!1sen!2sng!4v1715610283020!5m2!1sen!2sng" 
            width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            title="Map location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;