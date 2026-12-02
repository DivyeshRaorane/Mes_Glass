import React from 'react';
import { Formik, Form, Field } from 'formik';

const ConePreparation = () => {
  const initialValues = {
    // Core Preform Fields
    preformId: '', machine: '', oprId: '', preformOd: '',
    lengthBefore: '', lengthAfter: '', wtBefore: '', wtAfter: '',
    actualWtBefore: '', actualWtAfter: '', actualBotLoss: '0',
    status: '', majorReason: '', bottomLoss: '0', remarks: '',
    soakingBubbles: '', bottomJoint: '', insertionLength: '',
    fullWtAfter: '', coneLossKg: '', vslChanges: '', operatorIdBottom: '',
    matNo: '', password: '', recone: false, bend: false,

    // Time Loss Fields
    startDate: '2014-08-27', startTime: '09:20:54',
    endDate: '2014-08-27', endTime: '09:20:54',
    pna: '', maint: '', intBreak: '', prod: '', process: '', utility: '', totalLoss: '',
    timeLossReason: '',

    // Susceptor Fields
    susceptorMachine: '', consumptionCode: '', unit: '', changeDate: '2012-08-11',
    susceptorRemark: '', changeBy: ''
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] p-6 font-sans text-slate-700">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Top Header Bar */}
        <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
          <div>
            <h1 className="text-2xl font-black text-indigo-900 tracking-tight">CONE PREPARATION SYSTEM</h1>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Industrial Manufacturing Module</p>
          </div>
          <div className="flex gap-4">
             <div className="text-right">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">System Status</span>
                <span className="text-emerald-500 font-bold">● Connected</span>
             </div>
          </div>
        </header>

        <Formik initialValues={initialValues} onSubmit={(v) => console.log(v)}>
          {({ values }) => (
            <Form className="grid grid-cols-12 gap-6">
              
              {/* --- COLUMN 1: PRIMARY DATA ENTRY --- */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                  <h2 className="text-sm font-black text-slate-400 uppercase mb-6 tracking-widest">Preform Specifications</h2>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="Mat No" name="matNo" />
                        <InputField label="Password" name="password" type="password" />
                    </div>
                    
                    <InputField label="Preform ID" name="preformId" as="select" />
                    <InputField label="Machine" name="machine" as="select" />
                    <InputField label="Opr ID" name="oprId" as="select" />
                    
                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="Preform OD (mm)" name="preformOd" />
                        <div className="flex items-end pb-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <Field type="checkbox" name="recone" className="w-4 h-4 rounded border-slate-300" />
                                <span className="text-xs font-bold uppercase">Recone</span>
                            </label>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="Length Before (cm)" name="lengthBefore" />
                        <InputField label="Length After (cm)" name="lengthAfter" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="Wt Before (gm)" name="wtBefore" />
                        <InputField label="Wt After (gm)" name="wtAfter" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="Actual Wt Before (Kg)" name="actualWtBefore" />
                        <InputField label="Actual Wt After (Kg)" name="actualWtAfter" />
                    </div>

                    <InputField label="Actual BOT Cone Loss" name="actualBotLoss" className="bg-yellow-50 border-yellow-200 font-bold text-amber-700" />
                  </div>
                </section>

                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <h2 className="text-sm font-black text-slate-400 uppercase mb-4 tracking-widest">Status & Quality</h2>
                    <div className="space-y-4">
                        <div className="flex gap-4 items-center">
                            <div className="flex-1"><InputField label="Status" name="status" as="select" /></div>
                            <label className="flex items-center gap-2 mt-4 cursor-pointer">
                                <Field type="checkbox" name="bend" className="w-4 h-4 text-rose-500 rounded" />
                                <span className="text-xs font-bold text-rose-600 uppercase">BEND</span>
                            </label>
                        </div>
                        <InputField label="Major Reason of Loss" name="majorReason" as="select" />
                        <InputField label="Bottom Loss (cm)" name="bottomLoss" />
                    </div>
                </section>
              </div>

              {/* --- COLUMN 2: TIME LOSS & ADDITIONAL --- */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                <section className="bg-indigo-900 text-white p-6 rounded-2xl shadow-lg shadow-indigo-200">
                  <h2 className="text-xs font-black text-indigo-300 uppercase mb-6 tracking-widest">Time & Fab Settings</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <InputField label="Start Date" name="startDate" type="date" dark />
                        <InputField label="Start Time" name="startTime" type="time" dark />
                    </div>
                    <div className="space-y-3">
                        <InputField label="End Date" name="endDate" type="date" dark />
                        <InputField label="End Time" name="endTime" type="time" dark />
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-indigo-800/50 rounded-xl border border-indigo-700">
                     <InputField label="Fab Time" name="fabTime" dark />
                     <div className="flex gap-3 mt-4">
                        <button type="submit" className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2 rounded-lg transition-all uppercase text-sm">Submit</button>
                        <button type="button" className="flex-1 bg-indigo-700 hover:bg-indigo-600 text-white font-bold py-2 rounded-lg transition-all uppercase text-sm">Exit</button>
                     </div>
                  </div>
                </section>

                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <h2 className="text-sm font-black text-cyan-600 uppercase mb-4 tracking-widest">Cone Prep Time Loss</h2>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                        <InputField label="PNA" name="pna" sm />
                        <InputField label="PROD." name="prod" sm />
                        <InputField label="MAINT." name="maint" sm />
                        <InputField label="PROCESS" name="process" sm />
                        <InputField label="INT.BREAK" name="intBreak" sm />
                        <InputField label="UTILITY" name="utility" sm />
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100">
                        <InputField label="Time Loss Reason" name="timeLossReason" sm />
                        <div className="mt-3 bg-slate-50 p-2 rounded flex justify-between items-center">
                            <span className="text-[10px] font-bold uppercase text-slate-400">Total Loss</span>
                            <span className="font-mono font-bold text-indigo-600 text-lg">0.00</span>
                        </div>
                    </div>
                </section>

                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <InputField label="Remarks & Other Reasons" name="remarks" component="textarea" rows="2" />
                </section>
              </div>

              {/* --- COLUMN 3: SUSCEPTOR & BOTTOM DETAILS --- */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                
                {/* Alert Box */}
                <div className="bg-white border-2 border-rose-100 p-4 rounded-2xl flex items-center justify-between shadow-sm">
                    <div>
                        <h4 className="text-rose-500 font-black text-xs uppercase tracking-tighter">Susceptor Change Alert</h4>
                        <p className="text-slate-400 text-[10px]">Critical Maintenance Notification</p>
                    </div>
                    <div className="bg-yellow-400 px-4 py-2 rounded-lg font-mono font-bold text-slate-900 border-b-4 border-yellow-600">
                        COUNT: 0
                    </div>
                </div>

                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h2 className="text-sm font-black text-slate-400 uppercase mb-6 tracking-widest">Susceptor Change Entry</h2>
                  <div className="space-y-4">
                    <InputField label="Machine Code" name="susceptorMachine" as="select" />
                    <InputField label="Consumption Code" name="consumptionCode" as="select" />
                    <InputField label="Unit" name="unit" as="select" />
                    <InputField label="Change Date" name="changeDate" type="date" />
                    <InputField label="Remark" name="susceptorRemark" component="textarea" rows="2" />
                    <InputField label="Change By" name="changeBy" />
                    <div className="flex gap-2">
                        <button type="button" className="flex-1 bg-slate-800 text-white py-2 rounded font-bold uppercase text-xs">Submit</button>
                        <button type="button" className="flex-1 bg-slate-100 text-slate-500 py-2 rounded font-bold uppercase text-xs">Exit</button>
                    </div>
                  </div>
                </section>

                <section className="bg-slate-800 text-slate-300 p-6 rounded-2xl border border-slate-700">
                    <h2 className="text-[10px] font-black uppercase mb-4 tracking-[0.2em] text-slate-500">Final Processing Details</h2>
                    <div className="space-y-3">
                        <InputField label="Soaking Bubbles in Cone" name="soakingBubbles" as="select" dark />
                        <InputField label="Insertion Length(cm)" name="insertionLength" dark />
                        <InputField label="Bottom Joint" name="bottomJoint" as="select" dark />
                        <InputField label="Full Wt of Pref Aft Cone" name="fullWtAfter" dark />
                        <InputField label="Cone Loss in Kg(SOC)" name="coneLossKg" dark />
                        <InputField label="VSL Changes (Element/Plate/etc)" name="vslChanges" component="textarea" rows="2" dark />
                        <InputField label="Operator ID" name="operatorIdBottom" dark />
                    </div>
                </section>
              </div>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// Advanced Reusable Input Component
const InputField = ({ label, name, sm, dark, className, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className={`font-bold tracking-wide ${dark ? 'text-slate-400' : 'text-slate-500'} ${sm ? 'text-[10px]' : 'text-[11px]'} uppercase`}>
        {label}
    </label>
    <Field
      name={name}
      className={`
        w-full transition-all duration-200 outline-none rounded-lg border px-3
        ${dark ? 'bg-slate-900 border-slate-700 text-white focus:border-indigo-400' : 'bg-white border-slate-200 text-slate-800 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'}
        ${sm ? 'py-1.5 text-sm' : 'py-2.5 text-sm'}
        ${className}
      `}
      {...props}
    />
  </div>
);

export default ConePreparation;