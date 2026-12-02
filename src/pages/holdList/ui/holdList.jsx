import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';

const HoldList = () => {
  const initialData = [
    { id: 'EE611CC1', qty: 128 }, { id: 'EE810CB2', qty: 122 },
    { id: 'EE614883', qty: 122 }, { id: 'EE503CH4', qty: 116 },
    { id: 'PE730B94', qty: 122 }, { id: 'PE811CL3', qty: 122 },
    { id: 'EE8168J2', qty: 122 }, { id: 'PE711C43', qty: 122 },
  ];

  const [searchTerm, setSearchTerm] = useState('');

  // Filter logic for the table
  const filteredData = initialData.filter(item => 
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      {/* Top Header - Constrained to same width as body */}
      <header className="w-[80%] mx-auto flex justify-between items-center mb-8 bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 leading-none">Hold List<span className="text-indigo-600"> Manager</span></h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">Production Control Unit</p>
          </div>
        </div>
        <button className="bg-slate-100 text-slate-600 hover:bg-rose-500 hover:text-white px-6 py-2 rounded-xl font-bold transition-all border border-slate-200 hover:border-rose-500">
          Exit System
        </button>
      </header>

      {/* Main Content: Set to 80% Width */}
      <div className="w-[80%] mx-auto grid grid-cols-12 gap-8">
        
        {/* Left Section: Stats & Search (4 Columns) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100">
            <h3 className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">Quick Filter</h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search Preform ID..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pl-12 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg className="w-5 h-5 text-slate-400 absolute left-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-3xl shadow-xl text-white">
            <p className="text-indigo-100 text-sm font-medium">Total Items on Hold</p>
            <h2 className="text-4xl font-black mt-1">{initialData.length}</h2>
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-xs">
              <span>System Status: <b>Active</b></span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
          </div>
        </div>

        {/* Right Section: Table & Actions (8 Columns) */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-white">
              <h2 className="text-lg font-bold text-slate-800">Currently Hold ID List</h2>
              <div className="flex gap-2">
                 <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg></button>
              </div>
            </div>
            
            <div className="overflow-auto max-h-[400px]">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 sticky top-0 border-b border-slate-100 z-10">
                  <tr>
                    <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Preform ID</th>
                    <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Quantity</th>
                    <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredData.map((row, i) => (
                    <tr key={i} className="hover:bg-indigo-50/50 transition-all group">
                      <td className="p-4 font-mono text-sm text-slate-600 font-bold group-hover:text-indigo-600">{row.id}</td>
                      <td className="p-4 text-sm text-right font-black text-slate-700">{row.qty}</td>
                      <td className="p-4 text-center">
                        <button className="text-xs font-bold text-indigo-500 hover:text-indigo-700 underline underline-offset-4 opacity-0 group-hover:opacity-100 transition-all">
                          Select ID
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredData.length === 0 && (
                <div className="p-20 text-center text-slate-400 font-medium">No results found for "{searchTerm}"</div>
              )}
            </div>

            {/* Reload Section using Formik */}
            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <h3 className="text-xs font-black text-slate-500 uppercase mb-4 tracking-tighter">Reload / Update Inventory</h3>
              
              <Formik
                initialValues={{ preformId: '', qty: '' }}
                onSubmit={(values, { resetForm }) => {
                  alert(`Reloading ID: ${values.preformId} with Qty: ${values.qty}`);
                  resetForm();
                }}
              >
                <Form className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-5">
                    <Field 
                      as="select" 
                      name="preformId" 
                      className="w-full bg-white border border-slate-200 rounded-xl p-3.5 text-sm shadow-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    >
                      <option value="">Select ID from List</option>
                      {initialData.map(item => (
                        <option key={item.id} value={item.id}>{item.id}</option>
                      ))}
                    </Field>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <Field 
                      name="qty" 
                      type="number"
                      placeholder="Enter Quantity" 
                      className="w-full bg-white border border-slate-200 rounded-xl p-3.5 text-sm shadow-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <button 
                      type="submit"
                      className="w-full h-full bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-md active:scale-95"
                    >
                      ReLoad ID
                    </button>
                  </div>
                </Form>
              </Formik>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HoldList;