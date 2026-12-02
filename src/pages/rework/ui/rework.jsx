import React from 'react';
import { Formik, Form, Field } from 'formik';

const Rework = () => {
  const initialValues = {
    // Rework Section
    date: '2014-08-27', mcNo: '', preformId: '', operatorId: '',
    reworkCategory: '', reworkFirstSecond: '', typeOfRework: '',
    h2Flow: '', o2Flow: '', timeMinutes: '', h2Consumption: '',
    o2Consumption: '', remark: '', carriageSpeed: '', brokenHandler: '',

    // Acceptance Section
    preidAcceptance: '', remarkAcceptance: 'OK', password: '',

    // Time Loss Section
    machineNumber: '', typeOfMachine: '', entryDate: '2014-08-27', entryTime: '09:22:52',
    downFrom: '2014-08-27', downTime: '09:22:52', restatedDate: '2014-08-27',
    restatedTime: '09:22:52', totalBreakDownTime: '', breakdownOwner: '',
    spareUsed: '', breakdownReason: '', workDoneBy: '', entryDoneBy: '',
    shift: '',

    // Consumption Section
    machineArea: '', machineNumberConsumption: '', modifiedMcNo: '',

    // Report Section
    reportFrom: '2014-08-27', reportTo: '2014-08-27',
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-800 font-sans">
      <div className="max-w-[1600px] mx-auto">
        
        <header className="mb-8 flex justify-between items-end border-b-2 border-slate-200 pb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">GWL PRODUCTION CONSOLE</h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.3em]">Module: Rework & Time Loss Analysis</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border shadow-sm">
            <span className="text-[10px] block font-black text-slate-400 uppercase">System Date</span>
            <span className="font-mono font-bold text-indigo-600">27.08.2014</span>
          </div>
        </header>

        <Formik initialValues={initialValues} onSubmit={(v) => console.log(v)}>
          {({ values }) => (
            <Form className="grid grid-cols-12 gap-6">
              
              {/* --- COLUMN 1: REWORK & GAS FLOW (BLUE THEME) --- */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                <section className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-blue-500 relative">
                  <h2 className="text-blue-600 text-sm font-black uppercase mb-6 tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                    Rework & Flow Entry
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <InputField label="Date" name="date" type="date" />
                    <InputField label="Mc No" name="mcNo" as="select" />
                  </div>
                  
                  <div className="space-y-4">
                    <InputField label="Preform ID" name="preformId" as="select" />
                    <InputField label="Operator ID" name="operatorId" />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="Rework Category" name="reworkCategory" as="select" />
                      <InputField label="Rework (1st/2nd)" name="reworkFirstSecond" as="select" />
                    </div>

                    <InputField label="Type of Rework" name="typeOfRework" as="select" />

                    <div className="grid grid-cols-2 gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <InputField label="H2 Flow (slpm)" name="h2Flow" />
                      <InputField label="O2 Flow (slpm)" name="o2Flow" />
                      <InputField label="H2 Consumption" name="h2Consumption" />
                      <InputField label="O2 Consumption" name="o2Consumption" />
                    </div>

                    <InputField label="Time (Minutes)" name="timeMinutes" />
                    <InputField label="Remark" name="remark" />
                    <InputField label="Carriage Speed" name="carriageSpeed" />
                    <InputField label="Handled Broken By" name="brokenHandler" />
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 uppercase text-sm">Submit</button>
                    <button type="button" className="px-6 bg-slate-100 text-slate-500 font-bold py-3 rounded-xl hover:bg-slate-200 transition-all uppercase text-sm">Exit</button>
                  </div>
                </section>
              </div>

              {/* --- COLUMN 2: TIME LOSS ENTRY (AMBER THEME) --- */}
              <div className="col-span-12 lg:col-span-5 space-y-6">
                <section className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-amber-500">
                  <h2 className="text-amber-600 text-sm font-black uppercase mb-6 tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    Time Loss Entry for GWL
                  </h2>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <InputField label="Machine Number" name="machineNumber" as="select" />
                      <InputField label="Entry Date" name="entryDate" type="date" />
                      <InputField label="Down From" name="downFrom" type="date" />
                      <InputField label="Restated Date" name="restatedDate" type="date" />
                    </div>
                    <div className="space-y-4">
                      <InputField label="Type of Machine" name="typeOfMachine" as="select" />
                      <InputField label="Entry Time" name="entryTime" type="time" />
                      <InputField label="Down Time" name="downTime" type="time" />
                      <InputField label="Restated Time" name="restatedTime" type="time" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-100">
                    <div className="space-y-4">
                      <InputField label="Total Break Down Time" name="totalBreakDownTime" className="bg-amber-50 font-bold" />
                      <InputField label="Name of Spare Used" name="spareUsed" />
                      <InputField label="Work Done By" name="workDoneBy" />
                    </div>
                    <div className="space-y-4">
                      <InputField label="Breakdown Owner" name="breakdownOwner" as="select" />
                      <InputField label="Break Down Reason" name="breakdownReason" />
                      <InputField label="Shift" name="shift" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <InputField label="Entry Done By" name="entryDoneBy" />
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button type="button" className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 uppercase text-sm">Save Entry</button>
                    <button type="button" className="px-8 border border-slate-200 text-slate-400 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all uppercase text-sm">Exit</button>
                  </div>
                </section>
              </div>

              {/* --- COLUMN 3: ACCEPTANCE & CONSUMPTION (INDIGO THEME) --- */}
              <div className="col-span-12 lg:col-span-3 space-y-6">
                
                {/* Rod Acceptance Card */}
                <section className="bg-indigo-900 text-white p-6 rounded-2xl shadow-xl">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-indigo-300 text-[10px] font-black uppercase tracking-[0.2em]">Rods Acceptance</h2>
                    <button type="button" className="text-[9px] bg-indigo-800 px-2 py-1 rounded border border-indigo-700 uppercase font-bold">WIP Details</button>
                  </div>
                  <div className="space-y-4">
                    <InputField label="Preid" name="preidAcceptance" as="select" dark />
                    <InputField label="Remark" name="remarkAcceptance" dark />
                    <InputField label="Password" name="password" type="password" dark />
                    <button type="button" className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold py-2 rounded-lg transition-all uppercase text-xs">Submit Acceptance</button>
                  </div>
                </section>

                {/* Consumption Booking Card */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h2 className="text-slate-400 text-[10px] font-black uppercase mb-4 tracking-widest">RM Consumption Booking</h2>
                  <div className="space-y-3">
                    <InputField label="Machine Area" name="machineArea" as="select" sm />
                    <InputField label="Machine Number" name="machineNumberConsumption" as="select" sm />
                    <InputField label="Modified MCNO" name="modifiedMcNo" sm />
                    
                    <div className="grid grid-cols-3 gap-2 pt-2">
                        <button type="button" className="bg-emerald-50 text-emerald-600 border border-emerald-100 py-2 rounded text-[10px] font-black uppercase hover:bg-emerald-600 hover:text-white transition-all">Save</button>
                        <button type="button" className="bg-slate-50 text-slate-500 border border-slate-100 py-2 rounded text-[10px] font-black uppercase hover:bg-slate-200 transition-all">Modify</button>
                        <button type="button" className="bg-rose-50 text-rose-600 border border-rose-100 py-2 rounded text-[10px] font-black uppercase hover:bg-rose-600 hover:text-white transition-all">Delete</button>
                    </div>
                  </div>
                </section>

                {/* Reports Card */}
                <section className="bg-slate-800 p-6 rounded-2xl shadow-sm text-white">
                  <h2 className="text-slate-500 text-[10px] font-black uppercase mb-4 tracking-widest">Analytics Report</h2>
                  <div className="space-y-3">
                    <InputField label="From Date" name="reportFrom" type="date" dark sm />
                    <InputField label="To Date" name="reportTo" type="date" dark sm />
                    <button type="button" className="w-full bg-white text-slate-900 py-2 rounded-lg font-bold text-xs uppercase mt-2 hover:bg-indigo-400 hover:text-white transition-all">Generate Report</button>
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

// Reusable Multi-Theme Input Component
const InputField = ({ label, sm, dark, className, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className={`font-black uppercase tracking-tighter ${dark ? 'text-slate-500' : 'text-slate-400'} ${sm ? 'text-[9px]' : 'text-[11px]'}`}>
      {label}
    </label>
    <Field
      className={`
        w-full transition-all duration-200 outline-none rounded-xl border
        ${dark ? 'bg-indigo-950 border-indigo-800 text-white focus:border-indigo-400' : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'}
        ${sm ? 'py-1.5 px-3 text-xs' : 'py-2.5 px-4 text-sm'}
        ${className}
      `}
      {...props}
    />
  </div>
);

export default Rework;