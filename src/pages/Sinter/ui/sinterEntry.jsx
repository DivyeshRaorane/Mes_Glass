import React from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { 
  Flame, Gauge, Thermometer, Activity, 
  UserCheck, ClipboardList, Save, XCircle 
} from 'lucide-react';

const CoreSinterEntry = () => {
const sinterInitialValues = {
  // Timings & Basics
  startDate: '', startTime: '', endDate: '', endTime: '',
  duration: '', recipe: '', startedBy: '', endedBy: '',
  
  // Pressure & Flow
  hePresPsi: '', cl2PresPsi: '', arPresPsi: '', sinterMcNo: '',
  heFlowLpm: '', cl2Flow: '', h2FlowLpm: '', vacuumTorr: '',
  
  // Furnace Parameters
  mainFurnaceZone1: '', mainFurnaceZone2: '', 
  cellSpeed: '', tubeNo: '', tubeSeq: '',
  
  // Repeating Data (Arrays)
  speeds: ['', '', '', '', ''],
  positions: ['', '', '', '', ''],
  temperatures: ['', '', '', ''],
  
  // Observations
  scrapperSuction: '', centreLineObservation: '', coreObservation: '',
  concerns: '', scrapReason: '',
  
  // The Grid (Delta Data)
  deltaRows: [{ time: '', val: '' }] 
};

  return (
    <Formik initialValues={sinterInitialValues} onSubmit={(v) => console.log(v)}>
      {({ values }) => (
        <Form className="p-8 bg-slate-50 min-h-screen space-y-6">
          
          {/* Header */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-orange-500 p-3 rounded-2xl shadow-lg shadow-orange-200">
                <Flame className="text-white w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900 uppercase">Core Sinter Entry</h1>
                <p className="text-slate-500 text-sm font-medium">Production Unit: </p>
              </div>
            </div>
            <div className="flex gap-3">
               <button type="button" className="px-6 py-2 rounded-xl border border-slate-200 font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-100 transition-all">
                  <XCircle size={18}/> Exit
               </button>
               <button type="submit" className="px-8 py-2 rounded-xl bg-orange-600 text-white font-bold flex items-center gap-2 hover:bg-orange-700 shadow-lg shadow-orange-200 transition-all">
                  <Save size={18}/> Save Sinter Data
               </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            
            {/* LEFT COLUMN: BASIC SPECS & PRESSURES */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <SectionCard title="Process Timing" icon={<Activity size={18}/>} color="orange">
                <InputGroup label="Start Date" name="startDate" type="date" />
                <InputGroup label="Start Time" name="startTime" type="time" />
                <InputGroup label="End Date" name="endDate" type="date" />
                <InputGroup label="End Time" name="endTime" type="time" />
                <InputGroup label="Duration (min)" name="duration" />
                <InputGroup label="Sinter M/C No" name="sinterMcNo" />
              </SectionCard>

              <SectionCard title="Gas & Pressure (Psi)" icon={<Gauge size={18}/>} color="blue">
                <InputGroup label="He Pres Psi" name="hePresPsi" />
                <InputGroup label="Cl2 Pres Psi" name="cl2PresPsi" />
                <InputGroup label="Ar Pres Psi" name="arPresPsi" />
                <InputGroup label="Vacuum (Torr)" name="vacuumTorr" />
              </SectionCard>
            </div>

            {/* MIDDLE COLUMN: FURNACE & DELTA GRID */}
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                   <h3 className="font-bold text-slate-800 flex items-center gap-2 underline decoration-orange-400 decoration-2">
                     <ClipboardList size={18}/> Delta Observation Grid
                   </h3>
                   <div className="flex gap-2">
                      <span className="bg-slate-100 px-3 py-1 rounded text-[10px] font-bold">DELTA</span>
                      <span className="bg-slate-100 px-3 py-1 rounded text-[10px] font-bold text-slate-400">SINT W/P</span>
                   </div>
                </div>
                {/* Modern Data Table */}
                <div className="border rounded-2xl overflow-hidden bg-slate-50">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-200/50 text-slate-600 font-bold">
                      <tr>
                        <th className="p-3">Time (min)</th>
                        <th className="p-3">Data Value</th>
                        <th className="p-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <tr key={i} className="border-t border-slate-200">
                          <td className="p-2"><input className="w-full bg-white border border-slate-200 rounded p-1 text-xs" /></td>
                          <td className="p-2"><input className="w-full bg-white border border-slate-200 rounded p-1 text-xs" /></td>
                          <td className="p-2"><input className="w-full bg-white border border-slate-200 rounded p-1 text-xs" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <SectionCard title="Furnace Settings" icon={<Flame size={18}/>} color="red">
                <InputGroup label="Main Furnace Zone-1" name="mainFurnaceZone1" />
                <InputGroup label="Main Furnace Zone-2" name="mainFurnaceZone2" />
                <InputGroup label="Cell Speed (mm/min)" name="cellSpeed" />
                <InputGroup label="Tube No" name="tubeNo" />
              </SectionCard>
            </div>

            {/* RIGHT COLUMN: REPEATING ARRAYS (Speed, Pos, Temp) */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <div className="bg-slate-900 p-6 rounded-3xl shadow-xl text-white">
                <h3 className="font-bold flex items-center gap-2 mb-4 text-orange-400">
                   <Thermometer size={18}/> Matrix Parameters
                </h3>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Speed</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Position</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Temp</div>
                  
                  {[0, 1, 2, 3, 4].map(i => (
                    <React.Fragment key={i}>
                      <Field name={`speeds[${i}]`} className="bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-orange-300" />
                      <Field name={`positions[${i}]`} className="bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-blue-300" />
                      {i < 4 && <Field name={`temperatures[${i}]`} className="bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-emerald-300" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <SectionCard title="Final Review" icon={<UserCheck size={18}/>} color="emerald">
                <InputGroup label="Started By" name="startedBy" type="select" options={['Rizwan Ahmed', 'Admin']} />
                <InputGroup label="Recipe" name="recipe" />
                <InputGroup label="Scrap Reason" name="scrapReason" type="select" options={['None', 'Damaged', 'Temp Issue']} />
              </SectionCard>
            </div>

          </div>
        </Form>
      )}
    </Formik>
  );
};

// --- Sub-Components ---
const SectionCard = ({ title, icon, color, children }) => {
  const themes = {
    orange: 'border-t-orange-500', blue: 'border-t-blue-500', 
    red: 'border-t-red-500', emerald: 'border-t-emerald-500'
  };
  return (
    <div className={`bg-white p-5 rounded-2xl border border-slate-200 border-t-4 ${themes[color]} shadow-sm`}>
      <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm">{icon} {title}</h3>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
  );
};

const InputGroup = ({ label, name, type = "text", options = [] }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{label}</label>
    {type === "select" ? (
      <Field as="select" name={name} className="w-full bg-slate-50 border border-slate-200 p-2 rounded-lg text-xs outline-none focus:border-orange-400">
        <option value="">Select...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </Field>
    ) : (
      <Field name={name} type={type} className="w-full bg-slate-50 border border-slate-200 p-2 rounded-lg text-xs outline-none focus:border-orange-400" />
    )}
  </div>
);

export default CoreSinterEntry;