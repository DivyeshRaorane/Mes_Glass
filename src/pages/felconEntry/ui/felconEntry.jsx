import React from 'react';
import { Formik, Form, Field } from 'formik';

const FelconEntry = () => {
  const initialValues = {
    processMode: 'End', // Start or End
    operator: '',
    felconType: '',
    felconCycle: '',
    selectedPreforms: [],
    showReport: false,
    reworkSearch: '',
  };

  const preformIds = [
    "PE624CA4", "EE808BJ2", "EE804AC3", "QE726C34", 
    "EE505BI3", "PE818A92", "EE507BI4", "PE809A41"
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 font-sans text-slate-800">
      <div className="max-w-[1600px] mx-auto space-y-4">
        
        {/* --- TOP HEADER --- */}
        <header className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">HF/HNO3 Cleaning Entry Screen</h1>
            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em]">Felcon Entry System</p>
          </div>
          <div className="flex gap-2">
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase">List of Preform for Reworking</button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase shadow-lg shadow-indigo-200">Direct to DT</button>
          </div>
        </header>

        <Formik initialValues={initialValues} onSubmit={(v) => console.log(v)}>
          {({ values }) => (
            <Form className="grid grid-cols-12 gap-4">
              
              {/* --- LEFT SIDEBAR: SELECTABLE PREFORMS --- */}
              <aside className="col-span-12 md:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm h-fit">
                <h2 className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">Select Preforms</h2>
                <div className="space-y-1 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {preformIds.map((id) => (
                    <label key={id} className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:bg-slate-50 hover:border-slate-200 cursor-pointer transition-all group">
                      <Field type="checkbox" name="selectedPreforms" value={id} className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                      <span className="text-lg font-mono font-bold text-indigo-600 group-hover:text-indigo-800">{id}</span>
                    </label>
                  ))}
                </div>
              </aside>

              {/* --- CENTER AREA: PROCESS CONTROLS --- */}
              <main className="col-span-12 md:col-span-5 space-y-4">
                {/* Control Panel */}
                <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-2 bg-slate-50 rounded-lg border border-slate-100">
                        <label className="flex items-center gap-2 cursor-pointer font-bold text-xs uppercase">
                          <Field type="radio" name="processMode" value="Start" className="text-indigo-600" /> Start
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer font-bold text-xs uppercase">
                          <Field type="radio" name="processMode" value="End" className="text-indigo-600" /> End
                        </label>
                      </div>
                      <InputField label="Operator" name="operator" />
                    </div>
                    <div className="space-y-4">
                      <InputField label="Felcon Type" name="felconType" as="select" />
                      <InputField label="Felcon Cycle" name="felconCycle" as="select" />
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button type="submit" className="flex-[2] bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg transition-all uppercase tracking-widest text-sm">End Process</button>
                    <button type="button" className="flex-1 bg-white border-2 border-slate-200 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-500 font-bold py-4 rounded-xl transition-all uppercase text-sm">Exit</button>
                  </div>

                  <label className="mt-6 flex items-center gap-2 cursor-pointer group">
                    <Field type="checkbox" name="showReport" className="w-4 h-4 rounded border-slate-300 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition-colors uppercase italic">I want to see Report!</span>
                  </label>
                </section>

                {/* Table Section */}
                <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-800 text-white text-[10px] uppercase tracking-[0.1em]">
                      <tr>
                        <th className="p-3 border-r border-slate-700">Preform</th>
                        <th className="p-3 border-r border-slate-700">Soak_To</th>
                        <th className="p-3 border-r border-slate-700">Soak_Opr</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[1, 2].map((i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="p-3 font-mono text-xs text-slate-400">---</td>
                          <td className="p-3 font-mono text-xs text-slate-400">---</td>
                          <td className="p-3 font-mono text-xs text-slate-400">---</td>
                          <td className="p-3 font-mono text-xs text-slate-400">---</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-2 bg-slate-900 flex justify-between items-center">
                    <span className="text-green-500 font-mono font-bold text-sm px-2">F-3746</span>
                    <div className="flex gap-1">
                       <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                       <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                    </div>
                  </div>
                </section>
              </main>

              {/* --- RIGHT AREA: REWORKING LIST --- */}
              <aside className="col-span-12 md:col-span-4 space-y-4">
                <section className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col h-[650px]">
                  <h2 className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">Preforms For Reworking</h2>
                  <div className="flex-1 overflow-y-auto bg-slate-50 rounded-xl p-3 border border-slate-100 custom-scrollbar">
                    <div className="space-y-2">
                       <ReworkItem id="PE315BF3" tag="REW" detail="REW FOR ATL D/V; MANY U/S PART AT I/F ATL;" />
                       <ReworkItem id="EE424BC5" tag="HOLD" detail="BUB IN CONE, ATL CLAD PART MANY U/S PART AT I/F ATL." />
                       <ReworkItem id="PE426AD3" tag="HOLD" detail="MANY U/S PART AT I/F SUS CCC BOT BEND" />
                       <ReworkItem id="EE610BH5" tag="HOLD" detail="HOLD FOR BAD I/F, CLAD BUBBLE; MANY U/S PART AT I/F ATL." />
                       <ReworkItem id="PE625CJ5" tag="HOLD" detail="SUS HA AND OH, MANY U/S PART AT I/F ATL." />
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex gap-2">
                        <Field name="reworkSearch" className="flex-1 bg-slate-100 border-none rounded-lg p-2 text-sm" placeholder="Search rework..." />
                        <button type="button" className="bg-slate-200 px-4 py-2 rounded-lg text-[10px] font-bold uppercase">List of C Type</button>
                    </div>
                    <div className="flex gap-2">
                        <button type="button" className="flex-1 bg-white border border-slate-200 py-2 rounded-lg text-[10px] font-bold uppercase hover:bg-indigo-50 hover:text-indigo-600 transition-all">Mark for REPFC</button>
                        <button type="button" className="flex-1 bg-white border border-slate-200 py-2 rounded-lg text-[10px] font-bold uppercase hover:bg-indigo-50 hover:text-indigo-600 transition-all">HF Preform Entry Path</button>
                    </div>
                  </div>
                </section>
              </aside>

            </Form>
          )}
        </Formik>

        {/* --- BOTTOM STATUS BAR --- */}
        <footer className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-slate-900 text-white rounded-2xl p-6 flex items-center justify-between shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-green-500/10 to-transparent"></div>
            <div className="relative z-10">
                <h4 className="text-green-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Charging Status</h4>
                <p className="text-xl font-mono">You Last Charged HF on <span className="text-green-400 underline decoration-green-900 underline-offset-4">26.08.2014 11:05:41 AM</span></p>
            </div>
            <div className="relative z-10 text-right">
                <span className="text-rose-500 text-[10px] font-black uppercase tracking-widest block mb-1">Alert Norms</span>
                <span className="text-2xl font-black text-rose-100 tracking-tighter">70 PREFORMS</span>
            </div>
          </div>
          <div className="bg-slate-900 flex items-center justify-center rounded-2xl shadow-xl border border-slate-800">
             <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="absolute w-full h-full rotate-[-90deg]">
                    <circle cx="40" cy="40" r="35" className="fill-none stroke-slate-800 stroke-[5px]" />
                    <circle cx="40" cy="40" r="35" className="fill-none stroke-green-500 stroke-[5px]" strokeDasharray="220" strokeDashoffset="220" />
                </svg>
                <span className="text-3xl font-black text-white">0</span>
             </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

// Reusable Helper Components
const InputField = ({ label, as, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
    <Field
      as={as}
      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
      {...props}
    />
  </div>
);

const ReworkItem = ({ id, tag, detail }) => (
  <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all cursor-default">
    <div className="flex items-center justify-between mb-1">
      <span className="text-sm font-black text-indigo-600 font-mono tracking-tight">{id}</span>
      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${tag === 'REW' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'}`}>
        {tag}
      </span>
    </div>
    <p className="text-[10px] leading-relaxed text-slate-500 font-medium">{detail}</p>
  </div>
);

export default FelconEntry;