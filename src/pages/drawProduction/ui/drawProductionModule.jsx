import React from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { 
  Factory, Ruler, Wind, Activity, Layers, 
  Save, XCircle, AlertTriangle, Thermometer, BarChart3
} from 'lucide-react';

const DrawProductionModule = () => {

    const drawInitialValues = {
  // Production Basics
  preformType: '', matNo: '', preformId: '', dia: '', 
  sinPreformLength: '', okPrefLen: '', capillary: '', capillaryLen: '',
  
  // Diameter Entry
  minDia: '', maxDia: '', diaVar: '', for700kmProcess: false,
  
  // Timing & Personnel
  drawDate: '2026-03-28', startTime: '09:10', endDate: '2026-03-28', endTime: '09:10',
  operatorId: '', shift: '', finishBy: '',
  
  // Weights & Volumes
  coreDepWeight: '', coolingDone: '', coolingHours: '', leftOverWt: '', 
  botConeLossWt: '', actualPreformVol: '', drawnCoreRodVol: '', volumeDiff: '',
  
  // Loss Reasons (The Grid)
  losses: [
    { reason: 'SCRATCHES', status: false, value: '' },
    { reason: 'BEND', status: false, value: '' },
    { reason: 'OVALITY', status: false, value: '' },
    // ... add all 12 from image
  ],

  // Gas & Consumptions
  o2Consumption: '', n2Consumption: '', mainDiffuser: '', bottomPlate: '',
  additionalDiffuser: '', capacitorBox: '', pyrometer: '', annealer: ''
};


  return (
    <Formik initialValues={drawInitialValues} onSubmit={(v) => console.log(v)}>
      <Form className="p-6 bg-[#f8fafc] min-h-screen space-y-6">
        
        {/* TOP ACTION BAR */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-100">
              <Factory className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight"> ROD Draw Details & Production</h1>
              <p className="text-xs font-bold text-slate-400">Unit ID: </p>
            </div>
          </div>
          <div className="flex gap-3">
             <button type="button" className="px-5 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all">EXIT</button>
             <button type="submit" className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-md hover:bg-indigo-700 flex items-center gap-2">
                <Save size={16}/> SAVE PRODUCTION DATA
             </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: IDENTIFICATION & PHYSICAL SPECS */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <DrawCard title="Preform Identification" icon={<Layers size={18}/>} color="indigo">
               <DrawInput label="Preform Type" name="preformType" />
               <DrawInput label="MatNo" name="matNo" />
               <div className="col-span-2">
                 <DrawInput label="Preform ID" name="preformId" highlight />
               </div>
               <DrawInput label="Sin Preform Length" name="sinPreformLength" />
               <DrawInput label="Capillary" name="capillary" />
            </DrawCard>

            <DrawCard title="Diameter & Purging" icon={<Ruler size={18}/>} color="sky">
               <div className="col-span-2 grid grid-cols-3 gap-2 bg-sky-50 p-3 rounded-xl border border-sky-100 mb-2">
                  <DrawInput label="Min Dia" name="minDia" />
                  <DrawInput label="Max Dia" name="maxDia" />
                  <DrawInput label="Dia Var" name="diaVar" />
               </div>
               <DrawInput label="O2 Consumption" name="o2Consumption" />
               <DrawInput label="N2 Consumption" name="n2Consumption" />
            </DrawCard>
          </div>

          {/* MIDDLE COLUMN: PROCESS TIMING & DRAW STATS */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <DrawCard title="Draw Process Logs" icon={<Activity size={18}/>} color="emerald">
               <DrawInput label="Draw Date" name="drawDate" type="date" />
               <DrawInput label="Start Time" name="startTime" type="time" />
               <DrawInput label="End Date" name="endDate" type="date" />
               <DrawInput label="End Time" name="endTime" type="time" />
               <div className="col-span-2 border-t border-slate-100 pt-4 mt-2 grid grid-cols-2 gap-4">
                  <DrawInput label="Operator ID" name="operatorId" type="select" options={['RIZWAN AHMED', 'ADMIN']} />
                  <DrawInput label="Shift" name="shift" type="select" options={['Day', 'Night']} />
               </div>
            </DrawCard>

            {/* LOSS REASONS GRID (REPLACING THE OLD LISTBOX) */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
               <div className="flex items-center gap-2 mb-4 font-bold text-slate-800 text-sm">
                  <AlertTriangle size={18} className="text-amber-500"/> Loss Reasons & Status
               </div>
               <div className="max-h-60 overflow-y-auto border rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 sticky top-0 border-b">
                      <tr>
                        <th className="p-3 text-slate-500 uppercase">Reason</th>
                        <th className="p-3 text-slate-500 uppercase text-center">Active</th>
                        <th className="p-3 text-slate-500 uppercase">Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {['SCRATCHES', 'BEND', 'OVALITY', 'SLIPPAGE', 'BUBBLES'].map((reason) => (
                        <tr key={reason} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 font-bold text-slate-700">{reason}</td>
                          <td className="p-3 text-center">
                            <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          </td>
                          <td className="p-2">
                             <input type="text" className="w-20 bg-slate-50 border rounded p-1 outline-none focus:border-indigo-400" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: GAS CONSUMPTION & VOLUMES */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <DrawCard title="Gas Consumption" icon={<Wind size={18}/>} color="purple">
               <DrawInput label="Main Diffuser" name="mainDiffuser" />
               <DrawInput label="Bottom Plate" name="bottomPlate" />
               <DrawInput label="Pyrometer" name="pyrometer" />
               <DrawInput label="Annealer" name="annealer" />
            </DrawCard>

            <DrawCard title="Volume & Temp" icon={<Thermometer size={18}/>} color="rose">
               <DrawInput label="Cooling Done?" name="coolingDone" type="select" options={['Yes', 'No']} />
               <DrawInput label="Cooling Hours" name="coolingHours" />
               <DrawInput label="Actual Preform Vol" name="actualPreformVol" />
               <DrawInput label="Drop Temp" name="dropTemp" />
            </DrawCard>
          </div>

        </div>

        {/* BOTTOM NOTES AREA */}
        <div className="bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-800">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Process Observations</label>
                 <Field as="textarea" name="concerns" rows="2" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:border-indigo-500 outline-none transition-all" placeholder="Enter concerns or remarks..." />
              </div>
              <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 flex flex-col justify-center">
                 <div className="flex justify-between items-center text-white">
                    <span className="text-xs font-bold text-slate-400 uppercase">Current Successor</span>
                    <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-lg text-sm font-black border border-indigo-500/30">1044-A</span>
                 </div>
                 <div className="mt-4 h-1 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-[75%] h-full bg-indigo-500"></div>
                 </div>
              </div>
           </div>
        </div>

      </Form>
    </Formik>
  );
};

// --- MODERN UI HELPERS ---
const DrawCard = ({ title, icon, color, children }) => {
  const themes = {
    indigo: 'border-t-indigo-500', sky: 'border-t-sky-500', 
    emerald: 'border-t-emerald-500', purple: 'border-t-purple-500',
    rose: 'border-t-rose-500'
  };
  return (
    <div className={`bg-white p-5 rounded-3xl border border-slate-200 border-t-4 ${themes[color]} shadow-sm hover:shadow-md transition-shadow`}>
      <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm uppercase tracking-tight">{icon} {title}</h3>
      <div className="grid grid-cols-2 gap-4">{children}</div>
    </div>
  );
};

const DrawInput = ({ label, name, type = "text", options = [], highlight = false }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider ml-1">{label}</label>
    {type === "select" ? (
      <Field as="select" name={name} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs font-bold outline-none focus:border-indigo-400 cursor-pointer">
        <option value="">Choose...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </Field>
    ) : (
      <Field name={name} type={type} className={`w-full border p-2.5 rounded-xl text-xs font-bold outline-none transition-all ${highlight ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-200 focus:border-indigo-400'}`} />
    )}
  </div>
);

export default DrawProductionModule;