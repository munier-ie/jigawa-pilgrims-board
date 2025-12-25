import { Link } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useSiteSettings } from '../hooks/useSiteSettings';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/ui/Spinner';

const Portal: React.FC = () => {
  const { settings } = useSiteSettings();
  const [activeStep, setActiveStep] = useState(1);
  
  if (!settings.registrationOpen) {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
            <Navbar />
            <main className="flex-grow flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white dark:bg-[#1a2e1a] rounded-2xl shadow-xl p-8 text-center border border-gray-100 dark:border-gray-800">
                    <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="material-symbols-outlined text-4xl text-red-500">lock_clock</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Registration Closed</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        The registration portal for Hajj {new Date().getFullYear()} is currently closed. Please check back later for updates or contact the support team.
                    </p>
                    <Link to="/" className="block w-full py-3 px-4 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-colors">
                        Back to Home
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
  }

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState<{[key: string]: boolean}>({});
  const [filePreviews, setFilePreviews] = useState<{[key: string]: string | null}>({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const passportPhotoRef = useRef<HTMLInputElement>(null);
  const passportScanRef = useRef<HTMLInputElement>(null);

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStep, showSuccess]);

  const steps = [
    { id: 1, label: "Bio-Data Information", icon: "person", progress: 15 },
    { id: 2, label: "Contact Info", icon: "home_pin", progress: 30 },
    { id: 3, label: "Next of Kin", icon: "diversity_3", progress: 45 },
    { id: 4, label: "Travel Documents", icon: "badge", progress: 60 },
    { id: 5, label: "Medical History", icon: "medical_services", progress: 75 },
    { id: 6, label: "Payment & Review", icon: "payments", progress: 95 },
  ];

  const handleNext = () => {
    if (activeStep < steps.length) {
      setLoading(true);
      // Simulate validation/saving delay
      setTimeout(() => {
        setLoading(false);
        setActiveStep(prev => prev + 1);
      }, 800);
    } else if (activeStep === 6) {
        setShowPaymentModal(true);
    }
  };

  const handleBack = () => {
    if (activeStep > 1) setActiveStep(prev => prev - 1);
  };
  
  const handleSaveDraft = () => {
      const promise = new Promise((resolve) => setTimeout(resolve, 2000));
      toast.promise(promise, {
          loading: 'Saving application draft...',
          success: 'Draft saved successfully!',
          error: 'Failed to save draft'
      });
  };

  const handleFileSelect = (fieldId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(prev => ({...prev, [fieldId]: true}));
      
      // Simulate upload delay
      setTimeout(() => {
          const objectUrl = URL.createObjectURL(file);
          setFilePreviews(prev => ({...prev, [fieldId]: objectUrl}));
          setUploading(prev => ({...prev, [fieldId]: false}));
          toast.success("File uploaded successfully");
      }, 1500);
    }
  };
  
  const triggerFileUpload = (fieldId: string) => {
      if (fieldId === 'passport_photo' && passportPhotoRef.current) {
          passportPhotoRef.current.click();
      } else if (fieldId === 'passport_scan' && passportScanRef.current) {
          passportScanRef.current.click();
      }
  };

  const clearFile = (fieldId: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setFilePreviews(prev => ({...prev, [fieldId]: null}));
      // Reset input value to allow re-selecting same file
      if (fieldId === 'passport_photo' && passportPhotoRef.current) passportPhotoRef.current.value = '';
      if (fieldId === 'passport_scan' && passportScanRef.current) passportScanRef.current.value = '';
  };

  const processPayment = () => {
      setPaymentProcessing(true);
      
      // Simulate Payment Gateway Interaction
      setTimeout(() => {
          setPaymentProcessing(false);
          setShowPaymentModal(false);
          setShowSuccess(true);
          toast.success("Payment Successful! Registration Complete.", {
              description: "Please print your registration slip."
          });
      }, 2000);
  };

  const currentStepData = steps.find(s => s.id === activeStep) || steps[0];

  // Financials
  const hajjFare = 4500000;
  const adminCharges = 50000;
  const serviceFee = 1435.89;
  const totalAmount = hajjFare + adminCharges + serviceFee;
  
  const formatCurrency = (val: number) => {
      return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(val);
  }

  const handlePrint = () => {
      window.print();
  }

  // Success / Summary View
  if (showSuccess) {
      return (
          <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4 flex justify-center print:bg-white print:p-0">
              <style>{`
                  @media print {
                      @page { margin: 0; size: auto; }
                      body * { visibility: hidden; }
                      #print-area, #print-area * { visibility: visible; }
                      #print-area { position: absolute; left: 0; top: 0; width: 100%; min-height: 100vh; margin: 0; padding: 40px; box-shadow: none; border: none; border-radius: 0; }
                      .no-print { display: none !important; }
                  }
              `}</style>

              <div className="max-w-3xl w-full">
                  {/* Actions Bar */}
                  <div className="flex justify-between items-center mb-6 no-print">
                      <button 
                          onClick={() => window.location.reload()}
                          className="flex items-center gap-2 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                          <span className="material-symbols-outlined">arrow_back</span>
                          Back to Home
                      </button>
                      <button 
                          onClick={handlePrint}
                          className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-lg shadow-primary/20"
                      >
                          <span className="material-symbols-outlined">print</span>
                          Print Slip
                      </button>
                  </div>

                  {/* Printable Slip */}
                  <div id="print-area" className="bg-white text-slate-900 p-8 md:p-12 rounded-xl shadow-xl border border-gray-200 relative overflow-hidden">
                      {/* Watermark */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCm9D0C0K3BnK7EalmYXdy27TjYwKU8Dm79ypjK199JIYGr6k0zSZ0J-k5_5HY_7FZBjyGhxZkDq3avskcRm8b01pEaorvUBuPprq9f1oE24utGYETGVLhL2uKw0WRYM-ZIpdmLf2GQaG8BVnNTQrP67ugxFee-iJ4fhQHL7nGp5qJY8PA_u7FC0L3u5Tejwgm2VgOUiLuXPtVySuf8m68VbpjxIVtcn8-eQw9rYm-sDlue7ta3LjwnyGqZnzMvgRX7peLrnK8FKei-" className="w-[500px]" alt="Watermark" />
                      </div>

                      {/* Header */}
                      <div className="flex justify-between items-start border-b-2 border-primary/20 pb-6 mb-8 relative z-10">
                          <div className="flex gap-4 items-center">
                              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCm9D0C0K3BnK7EalmYXdy27TjYwKU8Dm79ypjK199JIYGr6k0zSZ0J-k5_5HY_7FZBjyGhxZkDq3avskcRm8b01pEaorvUBuPprq9f1oE24utGYETGVLhL2uKw0WRYM-ZIpdmLf2GQaG8BVnNTQrP67ugxFee-iJ4fhQHL7nGp5qJY8PA_u7FC0L3u5Tejwgm2VgOUiLuXPtVySuf8m68VbpjxIVtcn8-eQw9rYm-sDlue7ta3LjwnyGqZnzMvgRX7peLrnK8FKei-" className="w-16 h-16 object-contain" alt="Logo" />
                              <div>
                                  <h1 className="text-2xl font-black uppercase text-primary leading-none">Jigawa State</h1>
                                  <h2 className="text-sm font-bold uppercase text-slate-900 tracking-wider">Muslim Pilgrims Welfare Board</h2>
                                  <p className="text-xs text-slate-500 mt-1">Block B, New Secretariat Complex, Takur, Dutse</p>
                              </div>
                          </div>
                          <div className="text-right">
                              <h3 className="text-xl font-bold text-slate-900">Registration Slip</h3>
                              <p className="text-sm text-slate-500">Hajj 2024 Exercise</p>
                              <div className="mt-2 inline-block bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded border border-green-200">
                                  CONFIRMED
                              </div>
                          </div>
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-3 gap-8 mb-8 relative z-10">
                          <div className="col-span-1">
                              {/* Photo Placeholder */}
                              <div className="w-full aspect-[3/4] bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden">
                                 {filePreviews['passport_photo'] ? (
                                    <img src={filePreviews['passport_photo']!} className="w-full h-full object-cover" alt="Passport" />
                                 ) : (
                                    <span className="material-symbols-outlined text-6xl text-gray-300">person</span>
                                 )}
                              </div>
                              <div className="mt-4 text-center">
                                  <p className="text-xs text-slate-500 uppercase">Pilgrim ID</p>
                                  <p className="text-lg font-mono font-bold text-slate-900">JGW/24/0045</p>
                              </div>
                          </div>
                          
                          <div className="col-span-2 space-y-6">
                              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                  <div>
                                      <p className="text-xs text-slate-500 uppercase font-semibold">Full Name</p>
                                      <p className="text-base font-bold text-slate-900 border-b border-gray-100 pb-1">MUSA, Ibrahim Abdullahi</p>
                                  </div>
                                  <div>
                                      <p className="text-xs text-slate-500 uppercase font-semibold">Gender / Age</p>
                                      <p className="text-base font-bold text-slate-900 border-b border-gray-100 pb-1">Male / 45 Years</p>
                                  </div>
                                  <div>
                                      <p className="text-xs text-slate-500 uppercase font-semibold">Passport Number</p>
                                      <p className="text-base font-bold text-slate-900 border-b border-gray-100 pb-1">A12345678</p>
                                  </div>
                                  <div>
                                      <p className="text-xs text-slate-500 uppercase font-semibold">Phone Number</p>
                                      <p className="text-base font-bold text-slate-900 border-b border-gray-100 pb-1">0803 000 0000</p>
                                  </div>
                                  <div>
                                      <p className="text-xs text-slate-500 uppercase font-semibold">State / LGA</p>
                                      <p className="text-base font-bold text-slate-900 border-b border-gray-100 pb-1">Jigawa / Dutse</p>
                                  </div>
                                  <div>
                                      <p className="text-xs text-slate-500 uppercase font-semibold">Registration Date</p>
                                      <p className="text-base font-bold text-slate-900 border-b border-gray-100 pb-1">{new Date().toLocaleDateString()}</p>
                                  </div>
                              </div>
                              
                              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                                  <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                                      <span className="material-symbols-outlined text-primary text-lg">flight</span>
                                      Flight Information (Provisional)
                                  </h4>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                      <div>
                                          <p className="text-xs text-slate-500">Batch Status</p>
                                          <p className="font-semibold text-slate-900">Pending Allocation</p>
                                      </div>
                                      <div>
                                          <p className="text-xs text-slate-500">Departure Center</p>
                                          <p className="font-semibold text-slate-900">Dutse International Airport</p>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>

                      {/* Payment Summary */}
                      <div className="border-t-2 border-dashed border-gray-200 pt-6 mb-8 relative z-10">
                          <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Payment Details</h4>
                          <div className="grid grid-cols-4 gap-4">
                              <div className="col-span-2">
                                  <p className="text-xs text-slate-500">Payment Reference</p>
                                  <p className="font-mono font-bold text-slate-900">RRR-2405-9982-1120</p>
                              </div>
                              <div>
                                  <p className="text-xs text-slate-500">Payment Method</p>
                                  <p className="font-semibold text-slate-900">Card Payment</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-xs text-slate-500">Total Amount Paid</p>
                                  <p className="font-black text-lg text-primary">{formatCurrency(totalAmount)}</p>
                              </div>
                          </div>
                      </div>

                      {/* Footer / QR */}
                      <div className="flex justify-between items-end mt-12 pt-4 border-t border-gray-200 relative z-10">
                          <div className="text-xs text-slate-400">
                              <p>Generated on {new Date().toLocaleString()}</p>
                              <p className="mt-1">This document is an official receipt of registration.</p>
                          </div>
                          <div className="flex items-center gap-4">
                              <div className="text-right">
                                  <div className="h-10 w-32 border-b border-slate-900 mb-1"></div>
                                  <p className="text-xs font-bold uppercase text-slate-900">Authorized Signature</p>
                              </div>
                              {/* QR Code Placeholder */}
                              <div className="w-20 h-20 bg-white border border-gray-200 p-1">
                                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=JigawaHajjPortal-Reg-0045-Verified" className="w-full h-full" alt="QR Code" />
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      );
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-40 fixed"
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/arabesque.png')" }}
      ></div>

      {/* Main Content */}
      <main className="relative z-10 flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Page Title & Intro */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">Hajj 2024 Pilgrim Registration</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl">Complete the mandatory e-filing process to secure your slot for the 2024 Hajj exercise. Please ensure all information provided is accurate and matches your official documents.</p>
            </div>
            <div className="flex items-center gap-3 bg-white dark:bg-surface-dark px-4 py-2 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Registration Deadline</span>
                <span className="text-sm font-bold text-red-600">April 30, 2024</span>
              </div>
              <span className="material-symbols-outlined text-red-500">calendar_clock</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Sidebar (Vertical Tabs) */}
          <aside className="w-full lg:w-72 flex-shrink-0 lg:sticky lg:top-24 self-start mb-8 lg:mb-0">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Application Progress</p>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Step {activeStep} of 6</span>
                  <span className="text-xs font-bold text-primary">{currentStepData.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                  <div className="bg-primary h-1.5 rounded-full transition-all duration-500" style={{ width: `${currentStepData.progress}%` }}></div>
                </div>
              </div>
              <nav className="flex flex-col p-2 space-y-1">
                {steps.map((step) => {
                  const isActive = step.id === activeStep;
                  const isCompleted = step.id < activeStep;
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => !loading && setActiveStep(step.id)}
                      disabled={loading}
                      className={`group flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg border-l-4 transition-all w-full text-left ${
                        isActive 
                          ? 'bg-primary/10 text-slate-900 dark:text-white border-primary' 
                          : isCompleted 
                            ? 'text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 border-transparent hover:border-gray-300'
                            : 'text-slate-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 border-transparent hover:border-gray-300'
                      }`}
                    >
                      <span className={`flex-shrink-0 size-8 flex items-center justify-center rounded-full transition-colors ${
                        isActive 
                          ? 'bg-primary text-black' 
                          : isCompleted
                            ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                            : 'bg-gray-100 dark:bg-gray-700 text-slate-500 dark:text-slate-400 group-hover:bg-white dark:group-hover:bg-gray-600 shadow-sm'
                      }`}>
                        <span className="material-symbols-outlined text-[18px]">
                          {isCompleted ? 'check' : step.icon}
                        </span>
                      </span>
                      <div className="flex flex-col">
                        <span>{step.label}</span>
                        {isActive && <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">In Progress</span>}
                      </div>
                    </button>
                  );
                })}
              </nav>
              <div className="p-4 mt-2 border-t border-gray-100 dark:border-gray-800">
                <button 
                    onClick={handleSaveDraft}
                    className="w-full flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">save</span>
                  Save Progress (Draft)
                </button>
              </div>
            </div>
          </aside>

          {/* Right Content (Form Area) */}
          <section className="flex-1 min-w-0">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden min-h-[600px] flex flex-col">
              {/* Form Header */}
              <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-5 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/30">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{currentStepData.label}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Please provide accurate information as requested below.</p>
                </div>
                <div className="hidden sm:flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined">{currentStepData.icon}</span>
                </div>
              </div>
              
              {/* Dynamic Form Content */}
              <div className="p-6 md:p-8 flex-1">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  
                  {/* Step 1: Bio-Data */}
                  {activeStep === 1 && (
                    <>
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Full Name (Surname First)</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="e.g. MUSA, Ibrahim Abdullahi" type="text" />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Date of Birth</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" type="date" />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Gender</label>
                            <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                            </select>
                          </div>
                          <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                              National Identity Number (NIN)
                              <span className="material-symbols-outlined text-slate-400 text-sm" title="Your 11-digit NIN from NIMC">info</span>
                            </label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base tracking-widest" maxLength={11} placeholder="Search NIN..." type="text" />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Marital Status</label>
                            <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                              <option value="">Select Status</option>
                              <option value="single">Single</option>
                              <option value="married">Married</option>
                              <option value="widowed">Widowed</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <hr className="border-gray-200 dark:border-gray-700" />
                      <div className="space-y-6">
                        <h4 className="text-lg font-medium text-slate-900 dark:text-white">Additional Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-1">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Occupation</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="Current Occupation" type="text" />
                          </div>
                          <div className="md:col-span-1">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">LGA (Origin)</label>
                            <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                              <option value="">Select LGA</option>
                              <option value="dutse">Dutse</option>
                              <option value="hadejia">Hadejia</option>
                              <option value="gumel">Gumel</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-lg font-medium text-slate-900 dark:text-white flex items-center gap-2">
                          Recent Passport Photograph
                          <span className="text-xs font-normal text-slate-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">Required</span>
                        </h4>
                        
                        <input 
                            type="file" 
                            ref={passportPhotoRef} 
                            onChange={(e) => handleFileSelect('passport_photo', e)} 
                            className="hidden" 
                            accept="image/*"
                        />

                        <div 
                            onClick={() => triggerFileUpload('passport_photo')}
                            className={`flex justify-center rounded-xl border-2 border-dashed ${filePreviews['passport_photo'] ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-600 hover:border-primary hover:bg-gray-50 dark:hover:bg-gray-800/50'} px-6 py-10 transition-colors group cursor-pointer relative overflow-hidden`}
                        >
                          {uploading['passport_photo'] ? (
                              <div className="flex flex-col items-center justify-center">
                                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2"></div>
                                  <p className="text-sm text-gray-500">Uploading...</p>
                              </div>
                          ) : filePreviews['passport_photo'] ? (
                               <div className="relative w-full flex flex-col items-center">
                                   <div className="size-32 rounded-lg overflow-hidden mb-3 border border-gray-200 dark:border-gray-700 shadow-sm">
                                       <img src={filePreviews['passport_photo'] || ''} alt="Passport Preview" className="w-full h-full object-cover" />
                                   </div>
                                   <div className="flex gap-2">
                                       <button 
                                          onClick={(e) => { e.stopPropagation(); triggerFileUpload('passport_photo'); }}
                                          className="text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 px-3 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-600 transition"
                                       >
                                           Change
                                       </button>
                                       <button 
                                          onClick={(e) => clearFile('passport_photo', e)}
                                          className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded hover:bg-red-100 transition"
                                       >
                                           Remove
                                       </button>
                                   </div>
                               </div>
                          ) : (
                              <div className="text-center">
                                <span className="material-symbols-outlined text-5xl text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">cloud_upload</span>
                                <div className="mt-4 flex text-sm leading-6 text-gray-600 dark:text-gray-400 justify-center">
                                  <span className="relative cursor-pointer rounded-md font-semibold text-primary hover:text-green-500">Upload a file</span>
                                  <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">PNG, JPG up to 5MB. Must be on white background.</p>
                              </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Step 2: Contact Info */}
                  {activeStep === 2 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Residential Address</label>
                            <textarea rows={3} className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="Enter your full home address"></textarea>
                         </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">State of Residence</label>
                            <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                              <option value="jigawa">Jigawa</option>
                              <option value="kano">Kano</option>
                              <option value="bauchi">Bauchi</option>
                              <option value="other">Other</option>
                            </select>
                         </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">City / Town</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="e.g. Dutse" type="text" />
                         </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Phone Number</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="0803 000 0000" type="tel" />
                         </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Email Address (Optional)</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="you@example.com" type="email" />
                         </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Next of Kin */}
                  {activeStep === 3 && (
                     <div className="space-y-6">
                       <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg flex gap-3">
                          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">info</span>
                          <p className="text-sm text-blue-800 dark:text-blue-200">Your Next of Kin will be contacted in case of any emergency during the Hajj exercise.</p>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="Next of Kin's Full Name" type="text" />
                         </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Relationship</label>
                            <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                              <option>Spouse</option>
                              <option>Child</option>
                              <option>Parent</option>
                              <option>Sibling</option>
                              <option>Relative</option>
                            </select>
                         </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Phone Number</label>
                            <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="Contact Number" type="tel" />
                         </div>
                         <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Residential Address</label>
                            <textarea rows={2} className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="Address"></textarea>
                            <div className="mt-2 flex items-center gap-2">
                               <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" id="same_address" />
                               <label htmlFor="same_address" className="text-sm text-slate-600 dark:text-slate-400">Same as my residential address</label>
                            </div>
                         </div>
                       </div>
                     </div>
                  )}

                  {/* Step 4: Travel Documents */}
                  {activeStep === 4 && (
                     <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-2">
                             <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">International Passport Number</label>
                             <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base uppercase tracking-wider" placeholder="e.g. A12345678" type="text" />
                          </div>
                          <div>
                             <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Date of Issue</label>
                             <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" type="date" />
                          </div>
                          <div>
                             <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Date of Expiry</label>
                             <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" type="date" />
                             <p className="text-xs text-orange-600 mt-1">Must be valid for at least 6 months from Hajj date.</p>
                          </div>
                          <div className="md:col-span-2">
                             <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Place of Issue</label>
                             <input className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="e.g. Ikoyi, Lagos" type="text" />
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                        <h4 className="text-lg font-medium text-slate-900 dark:text-white flex items-center gap-2">
                          Passport Data Page
                          <span className="text-xs font-normal text-slate-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">Scan Required</span>
                        </h4>

                        <input 
                            type="file" 
                            ref={passportScanRef} 
                            onChange={(e) => handleFileSelect('passport_scan', e)} 
                            className="hidden" 
                            accept="image/*,application/pdf"
                        />

                        <div 
                            onClick={() => triggerFileUpload('passport_scan')}
                            className={`flex justify-center rounded-xl border-2 border-dashed ${filePreviews['passport_scan'] ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-600 hover:border-primary hover:bg-gray-50 dark:hover:bg-gray-800/50'} px-6 py-10 transition-colors group cursor-pointer`}
                        >
                          {uploading['passport_scan'] ? (
                               <div className="flex flex-col items-center justify-center">
                                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2"></div>
                                  <p className="text-sm text-gray-500">Uploading...</p>
                              </div>
                          ) : filePreviews['passport_scan'] ? (
                              <div className="relative w-full flex flex-col items-center">
                                   <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-3">
                                       <span className="material-symbols-outlined text-green-500 text-3xl">description</span>
                                       <div className="text-left">
                                           <p className="text-sm font-bold text-slate-900 dark:text-white">Passport_Scan.jpg</p>
                                           <p className="text-xs text-green-600">Upload Complete</p>
                                       </div>
                                   </div>
                                   <div className="flex gap-2">
                                       <button 
                                          onClick={(e) => { e.stopPropagation(); triggerFileUpload('passport_scan'); }}
                                          className="text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 px-3 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-600 transition"
                                       >
                                           Change
                                       </button>
                                       <button 
                                          onClick={(e) => clearFile('passport_scan', e)}
                                          className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded hover:bg-red-100 transition"
                                       >
                                           Remove
                                       </button>
                                   </div>
                               </div>
                          ) : (
                              <div className="text-center">
                                <span className="material-symbols-outlined text-5xl text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">description</span>
                                <div className="mt-4 flex text-sm leading-6 text-gray-600 dark:text-gray-400 justify-center">
                                  <span className="relative cursor-pointer rounded-md font-semibold text-primary hover:text-green-500">Upload scan</span>
                                  <p className="pl-1">of passport data page</p>
                                </div>
                                <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">PDF or JPG up to 2MB.</p>
                              </div>
                          )}
                        </div>
                      </div>
                     </div>
                  )}

                  {/* Step 5: Medical History */}
                  {activeStep === 5 && (
                     <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div>
                              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Blood Group</label>
                              <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                                <option>Unknown</option>
                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>O+</option>
                                <option>O-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                              </select>
                           </div>
                           <div>
                              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Genotype</label>
                              <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base">
                                <option>Unknown</option>
                                <option>AA</option>
                                <option>AS</option>
                                <option>SS</option>
                                <option>AC</option>
                              </select>
                           </div>
                           <div className="md:col-span-2">
                              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Do you have any known ailments or medical conditions?</label>
                              <textarea rows={3} className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-base" placeholder="e.g. Diabetes, Hypertension... (Leave blank if none)"></textarea>
                           </div>
                           <div className="md:col-span-2">
                               <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Pregnancy Status (Females Only)</label>
                               <div className="flex gap-4">
                                  <label className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 p-3 rounded-lg flex-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                                     <input type="radio" name="pregnancy" className="text-primary focus:ring-primary" />
                                     <span className="text-sm">Not Pregnant</span>
                                  </label>
                                  <label className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 p-3 rounded-lg flex-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                                     <input type="radio" name="pregnancy" className="text-primary focus:ring-primary" />
                                     <span className="text-sm">Pregnant</span>
                                  </label>
                               </div>
                           </div>
                        </div>
                     </div>
                  )}

                  {/* Step 6: Payment & Review */}
                  {activeStep === 6 && (
                     <div className="space-y-8">
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                           <h4 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">Applicant Summary</h4>
                           <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                 <p className="text-slate-500 dark:text-slate-400">Full Name</p>
                                 <p className="font-semibold text-slate-900 dark:text-white">MUSA, Ibrahim Abdullahi</p>
                              </div>
                              <div>
                                 <p className="text-slate-500 dark:text-slate-400">Passport Number</p>
                                 <p className="font-semibold text-slate-900 dark:text-white">A12345678</p>
                              </div>
                              <div>
                                 <p className="text-slate-500 dark:text-slate-400">LGA</p>
                                 <p className="font-semibold text-slate-900 dark:text-white">Dutse</p>
                              </div>
                              <div>
                                 <p className="text-slate-500 dark:text-slate-400">Phone</p>
                                 <p className="font-semibold text-slate-900 dark:text-white">0803 000 0000</p>
                              </div>
                           </div>
                        </div>

                        <div className="space-y-4">
                           <h4 className="font-bold text-lg text-slate-900 dark:text-white">Payment Breakdown</h4>
                           <div className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl divide-y divide-gray-100 dark:divide-gray-800">
                              <div className="p-4 flex justify-between items-center">
                                 <span className="text-slate-600 dark:text-slate-300">Hajj Fare 2024 (Deposit)</span>
                                 <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(hajjFare)}</span>
                              </div>
                              <div className="p-4 flex justify-between items-center">
                                 <span className="text-slate-600 dark:text-slate-300">Administrative Charges</span>
                                 <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(adminCharges)}</span>
                              </div>
                              <div className="p-4 flex justify-between items-center">
                                 <span className="text-slate-600 dark:text-slate-300">Platform Service Fee</span>
                                 <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(serviceFee)}</span>
                              </div>
                              <div className="p-4 flex justify-between items-center bg-gray-50 dark:bg-gray-900/30">
                                 <span className="font-bold text-lg text-slate-900 dark:text-white">Total Payable</span>
                                 <span className="font-bold text-xl text-primary">{formatCurrency(totalAmount)}</span>
                              </div>
                           </div>
                        </div>

                        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-100 dark:border-yellow-800 flex gap-3 items-start">
                           <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400">warning</span>
                           <div>
                              <p className="text-sm font-bold text-yellow-800 dark:text-yellow-200">Payment Notice</p>
                              <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">By proceeding, you agree to the terms and conditions of the Jigawa State Muslim Pilgrims Welfare Board. Payment is non-refundable except as stated in the official policy.</p>
                           </div>
                        </div>
                     </div>
                  )}

                </form>
              </div>
              
              {/* Form Footer / Actions */}
              <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 flex items-center justify-between border-t border-gray-200 dark:border-gray-700 mt-auto">
                <button 
                  onClick={activeStep === 1 ? undefined : handleBack}
                  className={`inline-flex items-center gap-2 rounded-lg bg-white dark:bg-transparent border border-gray-300 dark:border-gray-600 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${activeStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={activeStep === 1 || loading}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  {activeStep === 1 ? 'Back to Home' : 'Previous Step'}
                </button>
                <button 
                  onClick={handleNext}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-2.5 text-sm font-bold text-slate-900 hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:ring-offset-slate-900 transition-colors shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  type="button"
                >
                  {loading ? (
                      <>
                      <>
                        <Spinner size="sm" />
                        <span>Processing...</span>
                      </>
                      </>
                  ) : (
                      <>
                        {activeStep === 6 ? 'Proceed to Payment' : 'Save & Continue'}
                        <span className="material-symbols-outlined text-[18px]">{activeStep === 6 ? 'credit_card' : 'arrow_forward'}</span>
                      </>
                  )}
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Payment Gateway Simulation Modal */}
      {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
              <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200 dark:border-gray-700">
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-2xl">lock</span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Secure Payment</h3>
                      </div>
                      <button onClick={() => !paymentProcessing && setShowPaymentModal(false)} className="text-gray-400 hover:text-gray-600">
                          <span className="material-symbols-outlined">close</span>
                      </button>
                  </div>
                  <div className="p-6">
                      <div className="text-center mb-6">
                          <p className="text-sm text-gray-500 mb-1">Total Amount to Pay</p>
                          <p className="text-3xl font-black text-slate-900 dark:text-white">{formatCurrency(totalAmount)}</p>
                      </div>
                      
                      <div className="space-y-4 mb-6">
                          <div className="p-3 border rounded-lg border-gray-200 dark:border-gray-700 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors bg-white dark:bg-gray-800">
                              <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center">
                                  <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                              </div>
                              <span className="font-medium text-sm">Pay with Card</span>
                              <div className="ml-auto flex gap-2">
                                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                              </div>
                          </div>
                      </div>

                      <button 
                        onClick={processPayment}
                        disabled={paymentProcessing}
                        className="w-full h-12 rounded-lg bg-primary hover:bg-green-600 text-white font-bold transition-all shadow-lg flex items-center justify-center gap-2"
                      >
                         {paymentProcessing ? (
                             <>
                                <Spinner size="sm" light />
                                <span>Processing Payment...</span>
                             </>
                         ) : (
                             <>
                                <span className="material-symbols-outlined">check_circle</span>
                                <span>Pay Now</span>
                             </>
                         )}
                      </button>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-4 text-center">
                      <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
                          <span className="material-symbols-outlined text-xs">verified_user</span>
                          Secured by Remita
                      </p>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Portal;