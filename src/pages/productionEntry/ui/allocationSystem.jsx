import React from 'react';
import { Formik, Form, Field } from 'formik';

const AllocationSystem = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 p-6 font-sans">
      {/* Top Header */}
      <div className="max-w-[1600px] mx-auto flex justify-between items-center mb-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Allocation <span className="text-indigo-600">System</span></h1>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition">Allocate List</button>
          <button className="px-5 py-2 text-sm font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-xl transition">Exit</button>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-6">
        
        {/* Left Column: Machine Setup */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Machine Configuration</h3>
            <Formik initialValues={{ mcNo: '', mcType: '', mcSetup: '', mode: 'automatic' }} onSubmit={(v) => console.log(v)}>
              <Form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">MC Number</label>
                  <Field name="mcNo" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Enter ID..." />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold text-slate-700 mb-2">MC Type</label>
                    <Field as="select" name="mcType" className="bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none">
                      <option value="">Select</option>
                      <option value="lathe">Lathe</option>
                    </Field>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold text-slate-700 mb-2">MC Setup</label>
                    <Field as="select" name="mcSetup" className="bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none">
                      <option value="">Select</option>
                    </Field>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="block text-sm font-semibold text-slate-700 mb-3">Operation Mode</span>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Field type="radio" name="mode" value="automatic" className="text-indigo-600" />
                      <span className="text-sm">Automatic</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Field type="radio" name="mode" value="manual" className="text-indigo-600" />
                      <span className="text-sm">Manual</span>
                    </label>
                  </div>
                </div>

                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-95">
                  Allocate Machine
                </button>
              </Form>
            </Formik>
          </section>
        </div>

        {/* Center: Data Table */}
        <div className="col-span-12 lg:col-span-9 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h2 className="font-bold text-slate-800">Live Allocation Table</h2>
            <div className="flex gap-2">
               <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Real-time Feed</span>
            </div>
          </div>
          <div className="overflow-auto max-h-[500px]">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-white border-b border-slate-200">
                <tr>
                  {['Lathe No', 'Spindle 1 ID', 'Spindle 2 ID', 'Status', 'Timestamp'].map((head) => (
                    <th key={head} className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[...Array(10)].map((_, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono text-sm text-slate-600">L-{100 + i}</td>
                    <td className="p-4 text-sm">-</td>
                    <td className="p-4 text-sm">-</td>
                    <td className="p-4 text-sm"><span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold">VACANT</span></td>
                    <td className="p-4 text-sm text-slate-400">--:--</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Section: Management Panels */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Removal Panel */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm ring-1 ring-orange-500/10">
            <h3 className="text-orange-600 font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Removal from Allocation
            </h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="col-span-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Lathe No</label>
                <input className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2" />
              </div>
              <div className="col-span-2 space-y-2">
                <div className="flex items-center gap-3">
                  <input className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm" placeholder="Spindle 1 Allocate ID" />
                  <label className="text-xs flex items-center gap-1 font-semibold"><input type="checkbox" /> Hold</label>
                </div>
                <div className="flex items-center gap-3">
                  <input className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm" placeholder="Spindle 2 Allocate ID" />
                  <label className="text-xs flex items-center gap-1 font-semibold"><input type="checkbox" /> Hold</label>
                </div>
              </div>
            </div>
            <button className="w-full py-2 bg-slate-800 text-white rounded-xl font-semibold hover:bg-slate-900 transition">Delete Allocation</button>
          </div>

          {/* Delete Running ID Panel */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm ring-1 ring-rose-500/10">
            <h3 className="text-rose-600 font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
              Delete Running ID (Shift In-charge)
            </h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="col-span-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Lathe No</label>
                <input className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2" />
              </div>
              <div className="col-span-2 space-y-2">
                <input className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm" placeholder="Spindle 1 Running ID" />
                <input className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm" placeholder="Spindle 2 Running ID" />
              </div>
            </div>
            <button className="w-full py-2 bg-rose-500 text-white rounded-xl font-semibold hover:bg-rose-600 transition">Delete Running ID</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AllocationSystem;