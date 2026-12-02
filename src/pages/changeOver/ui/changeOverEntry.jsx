import React from 'react';
import { Formik, Form, Field } from 'formik';

const ChangeOverEntry = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 font-sans">
      {/* Top Navigation Bar */}
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-8 bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Change Over System <span className="text-blue-600">Entry</span>
          </h1>
        </div>
        <button className="bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 px-5 py-2 rounded-xl transition-all font-semibold border border-slate-200">
          Exit System
        </button>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        
        {/* Left: Mode Selection */}
        <aside className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Module Selection</h3>
            <div className="space-y-2">
              {['GECL4 Entry', 'Acetylene Connect', 'Acetylene Online'].map((item, idx) => (
                <button 
                  key={idx} 
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${idx === 2 ? 'bg-blue-50 text-blue-700 border border-blue-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-lg text-white">
            <h3 className="font-bold mb-3">Additional Controls</h3>
            <div className="grid grid-cols-1 gap-2">
              <button className="bg-white/10 hover:bg-white/20 py-2 rounded-lg text-sm font-medium backdrop-blur-sm transition">Temperature Profile</button>
              <button className="bg-white/10 hover:bg-white/20 py-2 rounded-lg text-sm font-medium backdrop-blur-sm transition">Historical Logs</button>
            </div>
          </div>
        </aside>

        {/* Center: Main Form */}
        <main className="col-span-12 lg:col-span-6">
          <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 ring-1 ring-slate-200/50">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-slate-800 underline decoration-blue-500 decoration-4 underline-offset-8">
                C2H2 Online Entry
              </h2>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase">System Live</span>
            </div>

            <Formik
              initialValues={{ date: '2024-08-27', grn: '', cylinder: '', location: '', operator: '', remarks: '' }}
              onSubmit={(v) => alert(JSON.stringify(v, null, 2))}
            >
              <Form className="space-y-5">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold text-slate-600 mb-2">Operation Date</label>
                    <Field name="date" type="date" className="bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:bg-white outline-none transition-all" />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold text-slate-600 mb-2">GRN Number</label>
                    <Field as="select" name="grn" className="bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400">
                      <option value="">Select Option</option>
                      <option value="GRN-882">GRN-882</option>
                    </Field>
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-2">Cylinder Serial Number</label>
                  <Field name="cylinder" placeholder="Enter cylinder ID..." className="bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold text-slate-600 mb-2">Location ID</label>
                    <Field name="location" className="bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none" />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold text-slate-600 mb-2">Operator Name</label>
                    <Field name="operator" className="bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none" />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-2">Shift Remarks</label>
                  <Field name="remarks" as="textarea" rows="3" className="bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none" placeholder="Enter any notes here..." />
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mt-4">
                  Confirm Change Over
                </button>
              </Form>
            </Formik>
          </div>
        </main>

        {/* Right: Reports & Analytics */}
        <section className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Reports</h3>
            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Report Range</label>
                <div className="mt-2 space-y-2">
                  <input type="date" className="w-full text-xs bg-white border border-slate-200 rounded p-2" />
                  <input type="date" className="w-full text-xs bg-white border border-slate-200 rounded p-2" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2">
                <button className="bg-slate-800 text-white text-sm py-2 rounded-lg font-semibold hover:bg-slate-900 transition flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  C2H2 Export
                </button>
                <button className="bg-white border border-slate-200 text-slate-700 text-sm py-2 rounded-lg font-semibold hover:bg-slate-50 transition">
                  GECL4 Export
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-l-4 border-amber-400 bg-amber-50 rounded-r-xl">
            <p className="text-xs text-amber-800 font-medium">
              <strong>Notice:</strong> All entries are logged with IP addresses for audit compliance.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ChangeOverEntry;