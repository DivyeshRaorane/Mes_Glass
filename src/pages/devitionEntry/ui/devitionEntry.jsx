import React from 'react';
import { Formik, Form, Field } from 'formik';
import { 
  AlertCircle, Activity, Droplets, Save, 
  ChevronRight, FileText, ClipboardCheck 
} from 'lucide-react';

const DeviationEntryForm = () => {

    const preformIdDetailValues = {
  // Core Specs
  productType: '', processType: '', depMcNo: '', thWeight: '', actWeight: '',
  operator: '', finishedBy: '', shift: '', mandrelNo: 'cmdmdrl', sequence: '',
  coreWtTarget: '', coreWtActual: '', elapsedTimeMin: '', depTimeMins: '',
  diameter: '', overallDensity: '', coreDensity: '', status: '',
  
  // Timings
  startDate: '2014-08-27', startTime: '09:07', endDate: '', endTime: '',
  coreEndDateTopping: '2014-08-27', coreEndTimeTopping: '09:07',

  // Technical Parameters
  zeroingValueLt: '', zeroingValueRt: '', geCoreAEndValue: '', gecl4Fluctuation: '',
  noOfGecl4Passes: '', finalGecl4ValueSlpm: '', scrapReason: '', 
  germaniumType: '', topping: '', silicaType: '', handleOdCm: '',
  noOfSpikesGt05: '', noOfSpikesLt05: '', wtWithMandrel: '', depRate: '',

  // MFCs & Consumption
  sicl4Mfc1: '', sicl4Mfc2: '', sicl4Mfc3: '', sicl4Mfc4: '',
  wartTopCone: '', wartBotCone: '',
  rm_sicl4: '', rm_gecl4: '', rm_o2: '', rm_h2: '', rm_c2h2: '',
  concerns: '', changesDone: ''
};

  return (
    <Formik initialValues={{ /* values for deviation entry */ }} onSubmit={(v) => console.log(v)}>
      <Form className="p-6 bg-slate-50 min-h-screen space-y-6">
        
        {/* Header Section */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-rose-600 p-2.5 rounded-xl text-white shadow-lg shadow-rose-100">
              <AlertCircle size={24}/>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 uppercase tracking-tight">Core Glass Working Deviation</h1>
              <p className="text-xs font-bold text-slate-400">Process Control & Rework Entry</p>
            </div>
          </div>
          <div className="flex gap-2">
             <button type="button" className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-xs border border-slate-200 text-slate-600">CHECK IDs</button>
             <button type="submit" className="px-6 py-2 bg-rose-600 rounded-lg font-bold text-xs text-white shadow-md hover:bg-rose-700">SUBMIT DEVIATION</button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          
          {/* Main Deviation Details */}
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
               <div className="grid grid-cols-2 gap-4">
                  <DevInput label="Date" name="date" type="date" />
                  <DevInput label="Shift" name="shift" type="select" options={['Shift 1', 'Shift 2']} />
                  <DevInput label="Corerod ID" name="coreRodId" highlight />
                  <DevInput label="Operator ID" name="operatorId" />
                  <DevInput label="Material Code" name="materialCode" />
                  <DevInput label="Process Order" name="processOrder" />
               </div>

               <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-6">
                  <DevInput label="Straightening Done" name="straighteningDone" type="select" options={['YES', 'NO']} />
                  <DevInput label="Straightening Points" name="straighteningPoints" />
                  <DevInput label="4mm Stretching" name="stretching4mm" type="select" options={['YES', 'NO']} />
                  <DevInput label="Uniform Stretching" name="uniformStretching" type="select" options={['YES', 'NO']} />
                  <DevInput label="Fire Polish Done" name="firePolishDone" type="select" options={['YES', 'NO']} />
                  <DevInput label="Rework" name="rework" type="select" options={['YES', 'NO']} />
               </div>
            </div>

            {/* GAS CONSUMPTION TABLE - Replicating image_2ea2b9 footer */}
            <div className="bg-slate-900 p-6 rounded-3xl shadow-xl text-white">
               <h3 className="flex items-center gap-2 font-bold text-rose-400 mb-4 text-sm uppercase">
                  <Droplets size={18}/> Gas Consumption Matrix
               </h3>
               <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left">
                    <thead>
                      <tr className="text-slate-500 border-b border-slate-800">
                        <th className="pb-2">PROCESS</th>
                        <th className="pb-2">H2 FLOW</th>
                        <th className="pb-2">O2 FLOW</th>
                        <th className="pb-2">TIME (MIN)</th>
                        <th className="pb-2">H2 CONS</th>
                        <th className="pb-2">O2 CONS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {['Straightening', 'Joining', 'Fire Polish', 'Total'].map(row => (
                        <tr key={row}>
                          <td className="py-3 font-bold text-slate-300">{row}</td>
                          {[1,2,3,4,5].map(i => (
                            <td key={i} className="py-2 pr-2">
                               <input className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-rose-200 outline-none focus:border-rose-500" />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
               </div>
            </div>
          </div>

          {/* SIDEBAR: REPORTING & K-TYPE STRETCHING */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm border-t-4 border-t-indigo-500">
                <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm">
                   <ClipboardCheck size={18} className="text-indigo-500"/> Report Generation
                </h3>
                <div className="flex gap-3 items-end">
                   <DevInput label="From Date" name="fromDate" type="date" />
                   <DevInput label="To" name="toDate" type="date" />
                </div>
                <button type="button" className="w-full mt-4 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-xl border border-indigo-100 hover:bg-indigo-100 transition-all">GENERATE REPORT</button>
             </div>

             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm border-t-4 border-t-emerald-500">
                <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm">
                   <Activity size={18} className="text-emerald-500"/> K-Type Uniform Stretching
                </h3>
                <DevInput label="Preform ID (Preid)" name="preid" />
                <DevInput label="Target Diameter" name="targetDiameter" />
                <button type="button" className="w-full mt-4 py-3 bg-emerald-600 text-white font-black rounded-xl shadow-lg shadow-emerald-100">START PREFORM STRETCHING</button>
             </div>
          </div>

        </div>
      </Form>
    </Formik>
  );
};

// UI Helper
const DevInput = ({ label, name, type = "text", options = [], highlight = false }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
    {type === "select" ? (
      <Field as="select" name={name} className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs font-bold outline-none focus:border-rose-400">
        <option value="">Choose...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </Field>
    ) : (
      <Field name={name} type={type} className={`w-full border p-2.5 rounded-xl text-xs font-bold outline-none transition-all ${highlight ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-slate-50 border-slate-200 focus:border-rose-400'}`} />
    )}
  </div>
);

export default DeviationEntryForm;