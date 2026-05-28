import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  FileText, 
  CheckCircle, 
  Building, 
  Mail, 
  Phone, 
  MapPin, 
  FileDown, 
  Printer, 
  RefreshCw, 
  Layers, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  Info
} from 'lucide-react';
import { INDUSTRIAL_MATERIALS, TURNKEY_PHASES, AGRO_PRODUCTS } from '../data';
import { DivisionType, InquiryItem, InquiryFormState } from '../types';

export default function InquiryBuilder() {
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    deliveryAddress: '',
    additionalNotes: '',
    items: []
  });

  // Selector controls
  const [selectedType, setSelectedType] = useState<DivisionType>('industrial');
  const [selectedItemName, setSelectedItemName] = useState('');
  const [quantityValue, setQuantityValue] = useState<number>(10);
  const [quantityUnit, setQuantityUnit] = useState('Tons');
  
  // Submission & Receipt status
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState('');

  // Auto-fill default item selection on category toggle
  useEffect(() => {
    if (selectedType === 'industrial') {
      setSelectedItemName(INDUSTRIAL_MATERIALS[0].name);
      setQuantityUnit('Tons');
    } else if (selectedType === 'turnkey') {
      setSelectedItemName(TURNKEY_PHASES[0].title);
      setQuantityUnit('Phase Request');
    } else if (selectedType === 'agricultural') {
      setSelectedItemName(AGRO_PRODUCTS[0].name);
      setQuantityUnit('Metric Tons');
    }
  }, [selectedType]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemName) return;

    const newItem: InquiryItem = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: selectedType,
      itemName: selectedItemName,
      quantityValue,
      quantityUnit
    };

    setForm(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const handleRemoveItem = (id: string) => {
    setForm(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.items.length === 0) {
      alert('Please add at least one product or service to your inquiry.');
      return;
    }
    
    // Generate simple receipt number
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const code = selectedType === 'industrial' ? 'IND' : selectedType === 'agricultural' ? 'AGR' : 'TKY';
    setReceiptNumber(`AG-${code}-${randomNum}`);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      deliveryAddress: '',
      additionalNotes: '',
      items: []
    });
    setIsSubmitted(false);
    setSelectedType('industrial');
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <section id="inquiry-builder" className="py-24 bg-slate-100 text-slate-950 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Headers: Hidden during media-print */}
        {!isSubmitted && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-mono uppercase tracking-widest text-sky-600 bg-sky-100 border border-sky-200/50 px-3.5 py-1.5 rounded-full font-bold">
              Interactive Inquiry Center
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-4 text-slate-950 tracking-tight leading-none uppercase">
              Build Sourcing Inquiry
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-xl mx-auto">
              Draft comprehensive industrial, turnkey setup, or organic food sourcing items. 
              Review your customized list, specify details, and generate a printable corporate PDF quotation brief instantly.
            </p>
          </div>
        )}

        {/* PRINT REWARD VIEW: Visible during print and formatted nicely */}
        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl border border-slate-200 overflow-hidden"
          >
            {/* Header / Actions Panel - Hidden inside print */}
            <div className="p-6 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-850 print:hidden">
              <div className="flex items-center space-x-3">
                <div className="p-2 sm:p-2.5 bg-emerald-500 text-slate-950 rounded">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold tracking-tight text-sm sm:text-base">Inquiry Successfully Compiled</h3>
                  <p className="text-xs text-slate-400">Print receipt or download PDF options generated below.</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={triggerPrint}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold text-xs rounded uppercase tracking-wider transition-all inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Document</span>
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded uppercase tracking-wider transition-all inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>New Sourcing Builder</span>
                </button>
              </div>
            </div>

            {/* Document body: This is the official clean layout */}
            <div className="p-8 sm:p-12 print:p-0 font-sans text-slate-900 bg-white">
              {/* Corporate Identity */}
              <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-slate-900 pb-8 gap-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 uppercase">
                    AKSHAR GLOBAL
                  </h1>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 font-mono mt-0.5">
                    Essential Raw Materials &amp; Turnkey Plant Engineering
                  </p>
                  <div className="mt-3 text-xs text-slate-500 space-y-1">
                    <p className="flex items-center"><MapPin className="w-3.5 h-3.5 shrink-0 inline mr-1 text-slate-400" /> Kampala Office: Plot 14, Jinja Road, Kampala, Uganda</p>
                    <p className="flex items-center"><MapPin className="w-3.5 h-3.5 shrink-0 inline mr-1 text-slate-400" /> India Head: Old Padra Road, Vadodara, Gujarat, India</p>
                    <p className="flex items-center"><Mail className="w-3.5 h-3.5 shrink-0 inline mr-1 text-slate-400" /> exports@aksharglobal.com • imports@aksharglobal.com</p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="inline-block px-3 py-1 bg-slate-100 text-[10px] font-mono font-bold tracking-widest text-slate-800 uppercase rounded">
                    PROFORMA REQUEST
                  </span>
                  <p className="text-xl font-mono font-bold text-slate-900 mt-2">No: {receiptNumber}</p>
                  <p className="text-xs text-slate-500 mt-1">Date: {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <p className="text-xs text-slate-500">Validity: 90 Days</p>
                </div>
              </div>

              {/* Addresses section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 text-xs">
                <div>
                  <h4 className="font-bold text-slate-500 uppercase tracking-wider font-mono border-b border-slate-200 pb-1.5 mb-2.5">Inquirer Profiles (Client)</h4>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-900">{form.fullName}</p>
                    <p className="text-slate-700 font-semibold">{form.companyName}</p>
                    <p className="text-slate-650 flex items-center gap-1.5 mt-1.5"><Mail className="w-3 h-3 text-slate-400" /> {form.email}</p>
                    {form.phone && (
                      <p className="text-slate-650 flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" /> {form.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-500 uppercase tracking-wider font-mono border-b border-slate-200 pb-1.5 mb-2.5">Delivery Details</h4>
                  <div className="space-y-1">
                    <p className="text-slate-700 leading-normal whitespace-pre-line">{form.deliveryAddress || 'Immediate Ex-Warehouse / CIF Port Kampala / Sea CIF Mumbai Port Delivery requested.'}</p>
                    <div className="mt-2.5 bg-slate-50 border border-slate-100 p-2.5 rounded">
                      <p className="font-semibold text-slate-800 text-[11px] mb-0.5">25+ Years Trading Track Record</p>
                      <p className="text-[10px] text-slate-500">Your sourcing is fully supervised under certified high safety, fast shipping customs clearing channels.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sourcing Item Table */}
              <div className="my-8">
                <h4 className="font-bold text-slate-500 uppercase tracking-wider font-mono border-b border-slate-200 pb-1.5 mb-4">Brief Sourcing Specifications Layout</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-500 font-semibold uppercase tracking-wider">
                        <th className="py-2.5">Item Classification</th>
                        <th className="py-2.5">Target Raw Material/Service Specification</th>
                        <th className="py-2.5 text-right">Target Volume</th>
                        <th className="py-2.5 text-right">Purity/Standard SLA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {form.items.map((item, idx) => (
                        <tr key={item.id} className="align-top">
                          <td className="py-3 font-mono font-bold text-sky-600 uppercase text-[10px]">
                            {item.type}
                          </td>
                          <td className="py-3 pr-4">
                            <span className="font-bold text-slate-900 text-[13px]">{item.itemName}</span>
                          </td>
                          <td className="py-3 text-right font-bold text-slate-900">
                            {item.quantityValue} {item.quantityUnit}
                          </td>
                          <td className="py-3 text-right text-slate-505 font-mono">
                            Standard QC Passed
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Additional Notes Block */}
              {form.additionalNotes && (
                <div className="my-8 bg-slate-50 border border-slate-200 p-4 rounded-lg text-xs leading-relaxed">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wider mb-2 font-mono">Custom Inquirer Notes &amp; Logistics Directives</h4>
                  <p className="text-slate-700 whitespace-pre-line">{form.additionalNotes}</p>
                </div>
              )}

              {/* Signatures and guidelines */}
              <div className="mt-16 pt-8 border-t border-slate-200 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                  <div>
                    <h5 className="font-bold text-slate-900 uppercase">AKSHAR GLOBAL Sourcing Standard Operations</h5>
                    <p className="text-slate-500 mt-1.5 leading-relaxed">
                      This is an interactive proforma brief. Our corporate commercial desk in Vadodara, Gujarat and Kampala warehouses, will contact you within 24 working hours with proforma prices, ocean/surface freight estimations, and precise custom regulations updates.
                    </p>
                  </div>
                  <div className="space-y-4 text-center md:text-right">
                    <div className="inline-block border-b border-slate-300 w-48 h-12" />
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Verified Operations Compliance Desk</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Print trigger guide block - Hidden on Print */}
            <div className="bg-slate-50 p-6 border-t border-slate-200 text-center text-xs text-slate-500 print:hidden">
              <p>Want to adjust your items or list? Click <button onClick={handleReset} className="font-bold text-sky-600 hover:text-sky-700 cursor-pointer underline">Build New Sourcing Brief</button> to clear and start a fresh list inquiry template.</p>
            </div>
          </motion.div>
        ) : (
          <div id="inquiry-form-wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Input Selection controls */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-bold text-lg text-slate-900 uppercase tracking-tight">
                  1. Add Sourcing Requirements
                </h3>
                <p className="text-xs text-slate-500 mt-1">Select from our divisions to configure specific items and expected load volumes.</p>
              </div>

              {/* Tab options for Category Selection */}
              <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1.5 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedType('industrial')}
                  className={`py-2 rounded px-1.5 text-center font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    selectedType === 'industrial' 
                      ? 'bg-slate-900 text-white shadow' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Industrial
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType('turnkey')}
                  className={`py-2 rounded px-1.5 text-center font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    selectedType === 'turnkey' 
                      ? 'bg-slate-900 text-white shadow' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Turnkey
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType('agricultural')}
                  className={`py-2 rounded px-1.5 text-center font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    selectedType === 'agricultural' 
                      ? 'bg-slate-900 text-white shadow' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Organic Agro
                </button>
              </div>

              <form onSubmit={handleAddItem} className="space-y-4">
                {/* Specific item Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-mono">
                    Select Product / Process
                  </label>
                  <select
                    value={selectedItemName}
                    onChange={(e) => setSelectedItemName(e.target.value)}
                    className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500 bg-white"
                  >
                    {selectedType === 'industrial' && INDUSTRIAL_MATERIALS.map(m => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                    {selectedType === 'turnkey' && TURNKEY_PHASES.map(p => (
                      <option key={p.id} value={p.title}>{p.title}</option>
                    ))}
                    {selectedType === 'agricultural' && AGRO_PRODUCTS.map(a => (
                      <option key={a.id} value={a.name}>{a.name}</option>
                    ))}
                  </select>
                </div>

                {/* Units & Volume input */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-mono">
                      Quantity / Volume
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={quantityValue}
                      onChange={(e) => setQuantityValue(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-mono">
                      Unit
                    </label>
                    {selectedType === 'turnkey' ? (
                      <input
                        type="text"
                        value={quantityUnit}
                        disabled
                        className="w-full rounded border border-slate-200 p-2.5 text-xs bg-slate-50 cursor-not-allowed text-slate-550"
                      />
                    ) : (
                      <select
                        value={quantityUnit}
                        onChange={(e) => setQuantityUnit(e.target.value)}
                        className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500 bg-white hover:border-slate-300"
                      >
                        {selectedType === 'industrial' ? (
                          <>
                            <option value="Tons">Metric Tons</option>
                            <option value="Kilograms">Kilograms (Kg)</option>
                            <option value="Liters">Liters</option>
                            <option value="Drums">Steel Drums</option>
                          </>
                        ) : (
                          <>
                            <option value="Metric Tons">Metric Tons</option>
                            <option value="Kilograms">Kilograms (Kg)</option>
                            <option value="Bags">Bags (60kg Standard)</option>
                            <option value="20ft Containers">20ft Dry Cargo Containers</option>
                          </>
                        )}
                      </select>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded transition-all shadow-md inline-flex items-center justify-center space-x-1 px-4 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add To Inquiry List</span>
                </button>
              </form>

              {/* Mini Info Panel */}
              <div className="bg-sky-50 border border-sky-100 p-3.5 rounded-lg flex items-start space-x-2.5">
                <Info className="w-4.5 h-4.5 text-sky-600 shrink-0 mt-0.5" />
                <div className="text-[11px] leading-relaxed text-sky-850">
                  <span className="font-bold">Did you know?</span> Akshar Global handles domestic African freight routing out of Kampala warehouses, complying on all Material Safety Data Sheet (MSDS) regulations.
                </div>
              </div>

            </div>

            {/* Right: Selected Cart Summary and Form Client Credentials */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
              {/* Cart List section */}
              <div className="p-6 sm:p-8 bg-slate-10 text-slate-900 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg uppercase tracking-tight text-slate-950 inline-flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-sky-600" />
                    <span>2. Inquiry Sourcing List</span>
                  </h3>
                  <span className="px-2.5 py-1 bg-sky-100 border border-sky-200 text-sky-700 font-mono text-[10px] font-bold rounded">
                    {form.items.length} {form.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {form.items.length === 0 ? (
                  <div className="py-12 text-center text-slate-400">
                    <p className="text-xs">Your inquiry is empty. Select products on the left and click "Add to Inquiry List".</p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2 max-h-56 overflow-y-auto pr-1">
                    <AnimatePresence initial={false}>
                      {form.items.map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg text-xs"
                        >
                          <div className="pr-4">
                            <span className="text-[9px] font-mono font-bold bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded uppercase mr-2">{item.type}</span>
                            <span className="font-bold text-slate-800">{item.itemName}</span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="font-bold text-slate-900">{item.quantityValue} {item.quantityUnit}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(item.id)}
                              className="text-slate-400 hover:text-red-600 transition-colors p-1"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Form client info inputs */}
              <div className="p-6 sm:p-8 space-y-4">
                <h4 className="font-bold text-xs text-slate-400 uppercase tracking-widest font-mono">
                  3. Client Enterprise Credentials
                </h4>

                <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm(p => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g. Moses Mukasa"
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.companyName}
                      onChange={(e) => setForm(p => ({ ...p, companyName: e.target.value }))}
                      placeholder="e.g. Mukasa General Mills Ltd"
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))}
                      placeholder="e.g. moses@mukasamills.com"
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))}
                      placeholder="e.g. +256 701 234567"
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                      Delivery Sea CIF Port / City Address
                    </label>
                    <input
                      type="text"
                      value={form.deliveryAddress}
                      onChange={(e) => setForm(p => ({ ...p, deliveryAddress: e.target.value }))}
                      placeholder="e.g. Kampala Central Warehouse / CIF Mombasa Port"
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                      Additional Notes, Grade purity or PFD parameters specs
                    </label>
                    <textarea
                      rows={2}
                      value={form.additionalNotes}
                      onChange={(e) => setForm(p => ({ ...p, additionalNotes: e.target.value }))}
                      placeholder="Add specific target purity details, material safety constraints, or shipping timelines here..."
                      className="w-full rounded border border-slate-200 p-2.5 text-xs focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {/* Submission and proforma triggers */}
                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      disabled={form.items.length === 0}
                      className={`w-full py-4 text-center rounded text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center space-x-2 shadow-lg cursor-pointer ${
                        form.items.length === 0
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-slate-950 hover:text-white'
                      }`}
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Compile Proforma Sourcing Receipt</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
