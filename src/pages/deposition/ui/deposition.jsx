import React from 'react';
import { Formik, Form, Field } from 'formik';

const DepositionControl = () => {
  const spindleInitialValues = {
    preformId: '', burnerDist: '', assemblyGrade: '', wobbling: '', weight: '',
    coreRodDia: '', coreRodLen: '', depLen: '', thKine: '', depositedCsa: '',
    tensionCsa: '', primSuction: '', secSuctionLhs: '', secSuctionRhs: '', recipe: '',
    checks: []
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      {/* Header Section */}
      <div className="max-w-[1600px] mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex flex-wrap justify-between items-center gap-6">
          <div className="flex gap-8 items-center">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight italic">DEPOSITION<span className="text-indigo-600">PRO</span></h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">System Control Unit</p>
            </div>
            <div className="h-10 w-px bg-slate-200 hidden md:block"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <HeaderField label="Dep Lathe No" type="select" />
              <HeaderField label="Start Date" type="date" />
              <HeaderField label="Start Time" type="time" />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-900 transition shadow-lg shadow-slate-200">Get Allocated ID</button>
            <button className="bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-600 transition shadow-lg shadow-emerald-200">SUBMIT</button>
            <button className="bg-rose-50 text-rose-600 px-6 py-3 rounded-xl font-bold border border-rose-100 hover:bg-rose-100 transition">EXIT</button>
          </div>
        </div>
      </div>

      <Formik
        initialValues={{ spindle1: spindleInitialValues, spindle2: spindleInitialValues }}
        onSubmit={(values) => console.log(values)}
      >
        <Form className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SpindleCard title="Spindle 1" namePrefix="spindle1" accent="indigo" />
          <SpindleCard title="Spindle 2" namePrefix="spindle2" accent="sky" />
        </Form>
      </Formik>
    </div>
  );
};

const SpindleCard = ({ title, namePrefix, accent }) => (
  <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
    <div className={`bg-${accent}-600 p-4 flex justify-between items-center`}>
      <h2 className="text-white font-bold text-lg">{title}</h2>
      <span className="bg-white/20 text-white text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase">Active Monitor</span>
    </div>
    
    <div className="p-6 grid grid-cols-2 gap-x-8 gap-y-4">
      {/* Group 1: Assembly Info */}
      <div className="space-y-4">
        <InputField label="Preform ID" name={`${namePrefix}.preformId`} />
        <InputField label="Burner Dist (mm)" name={`${namePrefix}.burnerDist`} type="select" />
        <InputField label="Assembly Grade" name={`${namePrefix}.assemblyGrade`} />
        <InputField label="Wobbling in Assembly" name={`${namePrefix}.wobbling`} />
        <InputField label="Asbly Weight" name={`${namePrefix}.weight`} />
        <div className="p-3 bg-rose-50 rounded-xl border border-rose-100">
           <label className="text-[10px] font-black text-rose-400 uppercase">Alert: KM Loss Reason</label>
           <input className="w-full bg-transparent border-none focus:ring-0 text-rose-700 font-bold" placeholder="Reason..." />
        </div>
      </div>

      {/* Group 2: Rod Specs */}
      <div className="space-y-4">
        <InputField label="Core Rod Dia (mm)" name={`${namePrefix}.coreRodDia`} />
        <InputField label="Core Rod Len (mm)" name={`${namePrefix}.coreRodLen`} />
        <InputField label="Dep Len (mm)" name={`${namePrefix}.depLen`} />
        <InputField label="ThKine" name={`${namePrefix}.thKine`} />
        <InputField label="Deposited CSA (mm²)" name={`${namePrefix}.depositedCsa`} color="bg-blue-50" />
      </div>

      {/* Bottom Checkboxes & Recipe */}
      <div className="col-span-2 mt-4 pt-6 border-t border-slate-100">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            {['Preheat Trial Taken', 'Both orings changed', 'Auto Torch Cleaned', 'Thread Alignment Checked', 'Core in Cone'].map(check => (
              <label key={check} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm font-medium text-slate-600">{check}</span>
              </label>
            ))}
          </div>
          <div className="flex flex-col justify-end">
            <label className="text-xs font-bold text-slate-400 uppercase mb-2">Recipe Configuration</label>
            <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" rows="4" placeholder="Enter recipe string..." />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const HeaderField = ({ label, type }) => (
  <div className="flex flex-col">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight mb-1">{label}</label>
    <input type={type} className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
  </div>
);

const InputField = ({ label, name, type = "text", color = "bg-slate-50" }) => (
  <div>
    <label className="text-xs font-bold text-slate-500 mb-1.5 block">{label}</label>
    {type === "select" ? (
       <select className={`w-full ${color} border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-400`}>
         <option>Select Option</option>
       </select>
    ) : (
      <input type={type} className={`w-full ${color} border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-400 transition-all`} />
    )}
  </div>
);

export default DepositionControl;