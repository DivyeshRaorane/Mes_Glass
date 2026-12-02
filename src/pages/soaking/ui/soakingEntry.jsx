import React from 'react';
import { Formik, Form, Field } from 'formik';
import { 
  Thermometer, Wind, Timer, Settings, 
  User, CheckCircle, Save, XCircle, Unlock, Lock
} from 'lucide-react';

const SoakingEntryForm = () => {
const soakingInitialValues = {
  preformId: '', soakingMcNo: '', sinteredPreformDia: '',
  inTemperature: '', exitTemperature: '', rampDown: '',
  arN2Flow: '', soakTime: '',
  startDate: '2026-03-28', startTime: '12:00',
  
  // Purging Entry Group
  purgingWhileLoading: '', purgingWhileUnloading: '', 
  purgingDuringSoaking: '', vacuumDuringSoaking: '',
  o2Consumption: '', n2Consumption: '',
  
  // Footer / Admin
  status: '', changesDone: '', operator: '', finishBy: '',
  shift: '', concerns: ''
};

  return (
    <Formik initialValues={soakingInitialValues} onSubmit={(v) => console.log(v)}>
      <Form className="p-8 bg-slate-50 min-h-screen space-y-6">
        
        {/* Header with Barcode Controls */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-cyan-500 p-3 rounded-2xl shadow-lg shadow-cyan-200">
              <Thermometer className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 uppercase">Preform Soaking Entry</h1>
              <p className="text-slate-500 text-sm font-medium italic">Purging & Thermal Stabilization</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 border border-slate-200">
              <Lock size={16}/> Lock Barcode
            </button>
            <button type="button" className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 border border-slate-200">
              <Unlock size={16}/> Unlock Barcode
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          
          {/* LEFT: CORE THERMAL DATA */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <SoakCard title="Identification" icon={<Settings size={18}/>} color="cyan">
              <div className="col-span-2">
                <SoakInput label="Preform ID" name="preformId" placeholder="Scan or Enter ID" highlight />
              </div>
              <SoakInput label="Soaking M/C No" name="soakingMcNo" type="select" options={['MC-01', 'MC-02']} />
              <SoakInput label="Sintered Preform Dia" name="sinteredPreformDia" />
            </SoakCard>

            <SoakCard title="Temperature Specs" icon={<Thermometer size={18}/>} color="rose">
              <SoakInput label="In Temperature" name="inTemperature" />
              <SoakInput label="Exit Temperature" name="exitTemperature" />
              <SoakInput label="Ramp Down" name="rampDown" type="select" options={['Fast', 'Slow', 'Standard']} />
              <SoakInput label="Ar/N2 Flow" name="arN2Flow" />
            </SoakCard>
          </div>

          {/* MIDDLE: PURGING & CONSUMPTION */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <SoakCard title="Purging Entry Details" icon={<Wind size={18}/>} color="blue">
              <SoakInput label="Purging While Loading" name="purgingWhileLoading" type="select" options={['Yes', 'No']} />
              <SoakInput label="Purging While Unloading" name="purgingWhileUnloading" type="select" options={['Yes', 'No']} />
              <SoakInput label="Purging During Soaking" name="purgingDuringSoaking" type="select" options={['Yes', 'No']} />
              <SoakInput label="Vacuum During Soaking" name="vacuumDuringSoaking" type="select" options={['Yes', 'No']} />
              
              <div className="col-span-2 mt-4 p-4 bg-blue-50 rounded-2xl border border-blue-100 grid grid-cols-2 gap-4">
                 <div className="col-span-2 text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Gas Consumption</div>
                 <SoakInput label="O2 Consumption" name="o2Consumption" />
                 <SoakInput label="N2 Consumption" name="n2Consumption" />
              </div>
            </SoakCard>

            <SoakCard title="Finalization" icon={<User size={18}/>} color="slate">
              <SoakInput label="Operator" name="operator" type="select" options={['User A', 'User B']} />
              <SoakInput label="Finish By" name="finishBy" type="select" options={['Supervisor X', 'Supervisor Y']} />
              <SoakInput label="Shift" name="shift" type="select" options={['Shift-1', 'Shift-2']} />
              <SoakInput label="Status" name="status" type="select" options={['Pass', 'Hold', 'Reject']} />
            </SoakCard>
          </div>

          {/* RIGHT: TIMING & ACTION */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <SoakCard title="Time Logs" icon={<Timer size={18}/>} color="indigo">
              <div className="col-span-2">
                 <SoakInput label="Start Date" name="startDate" type="date" />
              </div>
              <div className="col-span-2">
                 <SoakInput label="Start Time" name="startTime" type="time" />
              </div>
              <div className="col-span-2 border-t border-slate-100 pt-4">
                <SoakInput label="Total Soak Time (Hrs)" name="soakTime" />
              </div>
            </SoakCard>

            <div className="flex flex-col gap-3 pt-4">
               <button type="submit" className="w-full py-4 bg-cyan-600 text-white font-black rounded-2xl shadow-lg shadow-cyan-200 hover:bg-cyan-700 transition-all flex items-center justify-center gap-2">
                  <Save size={20}/> SUBMIT DATA
               </button>
               <button type="button" className="w-full py-3 bg-white text-slate-400 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <XCircle size={18}/> EXIT MODULE
               </button>
            </div>
          </div>

        </div>

        {/* Footer Notes */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
           <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Changes Done</label>
                <Field name="changesDone" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:border-cyan-400 outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Concerns</label>
                <Field as="textarea" rows="1" name="concerns" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:border-cyan-400 outline-none" />
              </div>
           </div>
        </div>

      </Form>
    </Formik>
  );
};

// --- UI Helpers ---
const SoakCard = ({ title, icon, color, children }) => {
  const themes = {
    cyan: 'border-t-cyan-500', rose: 'border-t-rose-500', 
    blue: 'border-t-blue-500', indigo: 'border-t-indigo-500',
    slate: 'border-t-slate-800'
  };
  return (
    <div className={`bg-white p-5 rounded-3xl border border-slate-200 border-t-4 ${themes[color]} shadow-sm`}>
      <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm">{icon} {title}</h3>
      <div className="grid grid-cols-2 gap-4">{children}</div>
    </div>
  );
};

const SoakInput = ({ label, name, type = "text", options = [], highlight = false }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider ml-1">{label}</label>
    {type === "select" ? (
      <Field as="select" name={name} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs font-semibold outline-none focus:border-cyan-400">
        <option value="">Select...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </Field>
    ) : (
      <Field name={name} type={type} className={`w-full border p-2.5 rounded-xl text-xs font-semibold outline-none transition-all ${highlight ? 'bg-cyan-50 border-cyan-200 text-cyan-700' : 'bg-slate-50 border-slate-200 focus:border-cyan-400'}`} />
    )}
  </div>
);

export default SoakingEntryForm;