import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { Settings, Droplets, Thermometer, Box, FileText, ChevronRight } from 'lucide-react';

// Common Card Wrapper for Glassmorphism
const GlassCard = ({ title, icon: Icon, children }) => (
  <div className="bg-white/70 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl overflow-hidden h-full flex flex-col">
    <div className="bg-slate-900/90 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {Icon && <Icon className="text-blue-400 w-5 h-5" />}
        <h3 className="text-white font-bold text-xs uppercase tracking-widest">{title}</h3>
      </div>
      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
    </div>
    <div className="p-6 flex-1">
      {children}
    </div>
  </div>
);

const TopPlateChangeEntry = () => {
  const initialValues = {
    // Sintering Data (image_8f7328 / image_8f7364)
    sinterNo: '',
    opaquePlateChange: new Date().toISOString().split('T')[0],
    norm: '',
    changeReason: '',
    // Common Fields
    entryBy: '',
    entryDate: new Date().toISOString().split('T')[0],
    shift: '',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tighter">
              OPERATIONS <span className="text-blue-600">HUB</span>
            </h1>
            <p className="text-slate-500 font-medium">Real-time Industrial Data Acquisition</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-xl">
                <Settings className="text-blue-600 w-5 h-5" />
              </div>
              <div className="pr-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Current Session</p>
                <p className="text-sm font-bold text-slate-700"></p>
              </div>
            </div>
          </div>
        </header>

        <Formik
          initialValues={initialValues}
          onSubmit={(values) => console.log("System Sync:", values)}
        >
          {({ values }) => (
            <Form className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT: Sintering & Plate Entry (image_8ff3bd) */}
              <div className="lg:col-span-4">
                <GlassCard title="Sintering Entry" icon={Box}>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 px-1">Sinter No.</label>
                      <Field as="select" name="sinterNo" className="w-full p-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none transition-all">
                        <option value="">Select Unit</option>
                        <option value="S-01">Sinter Unit 01</option>
                        <option value="S-02">Sinter Unit 02</option>
                      </Field>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 px-1">Plate Change Date</label>
                      <Field type="date" name="opaquePlateChange" className="w-full p-3 border border-slate-200 rounded-2xl" />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 px-1">Norm / Reason</label>
                      <div className="grid grid-cols-1 gap-3">
                        <Field name="norm" placeholder="Value Norm" className="p-3 border border-slate-200 rounded-2xl" />
                        <Field as="textarea" name="changeReason" rows="3" placeholder="Reason for change..." className="p-3 border border-slate-200 rounded-2xl" />
                      </div>
                    </div>

                    <div className="pt-4 flex gap-2">
                      <button type="submit" className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                        SUBMIT <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </div>

              {/* CENTER: Temperature Logs (image_8f7328 / image_8f7364) */}
              <div className="lg:col-span-5">
                <GlassCard title="Temperature Matrix" icon={Thermometer}>
                  <div className="h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 pr-2">
                    <table className="w-full text-left">
                      <thead className="sticky top-0 bg-white z-10">
                        <tr className="text-[10px] font-bold text-slate-400 uppercase">
                          <th className="pb-4">Distance</th>
                          <th className="pb-4 text-center">Temp (°C)</th>
                          <th className="pb-4 text-right">Trend</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[0, 50, 100, 150, 200, 250, 300, 350, 400].map((dist) => (
                          <tr key={dist} className="group hover:bg-blue-50/50 transition-colors">
                            <td className="py-4 font-bold text-slate-600 text-sm">{dist} mm</td>
                            <td className="py-2">
                              <input 
                                type="number" 
                                className="w-full max-w-[100px] mx-auto block p-2 border border-slate-200 rounded-xl text-center font-mono text-blue-600 focus:border-blue-400 outline-none"
                                placeholder="--"
                              />
                            </td>
                            <td className="py-4 text-right">
                              <div className="h-1.5 w-12 bg-slate-100 rounded-full ml-auto overflow-hidden">
                                <div className="h-full bg-blue-400 w-2/3"></div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </GlassCard>
              </div>

              {/* RIGHT: Reports & History (All Images) */}
              <div className="lg:col-span-3 space-y-8">
                <GlassCard title="System Reports" icon={FileText}>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Date Range</span>
                      <Field type="date" name="fromDate" className="p-2 text-xs border rounded-xl" />
                      <Field type="date" name="toDate" className="p-2 text-xs border rounded-xl" />
                    </div>
                    <button type="button" className="w-full py-3 bg-slate-800 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-700 transition-colors">
                      Status Report
                    </button>
                  </div>
                </GlassCard>

                
              </div>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default TopPlateChangeEntry;