import React from 'react';
import { Formik, Form, Field } from 'formik';
import { 
  Cylinder, Scale, Clock, Zap, Save, ChevronRight, 
  Settings, Thermometer, Beaker, FileText 
} from 'lucide-react';

const PreformEntry = () => {
    const initialValues = {
  // Identifiers
  productType: '', preformId: '', storageLocation: '', processType: '',
  depMcNo: '', shift: '', operator: '', finishedBy: '',
  
  // Measurements
  thWeight: '', actWeight: '', mandrelNo: 'cmdmdrl', sequence: '',
  coreWtTarget: '', coreWtActual: '', elapsedTimeMin: '', depTimeMins: '',
  diameter: '', overallDensity: '', coreDensity: '', status: '',
  
  // Timings
  startDate: '', startTime: '', endDate: '', endTime: '',
  coreEndDateTopping: '', coreEndTimeTopping: '',

  // Process Values
  zeroingValueLt: '', zeroingValueRt: '', geCoreAEndValue: '',
  gecl4Fluctuation: '', noOfGecl4Passes: '', finalGecl4ValueSlpm: '',
  correctiveActionGecl4: '', scrapReason: '', germaniumType: '',
  topping: '', silicaType: '', handleOdCm: '', noOfSpikesGt: '',
  noOfSpikesLt: '', wtWithMandrel: '', mandateRunout: '', depRate: '',
  
  // Consumption & Gases
  sicl4_mfc1: '', sicl4_mfc2: '', sicl4_mfc3: '', sicl4_mfc4: '',
  wartTopCone: '', wartBotCone: '', concerns: '',
  rm_sicl4: '', rm_gecl4: '', rm_o2: '', rm_h2: '', rm_c2h2: ''
};
  return (
    <Formik initialValues={initialValues} onSubmit={(v) => console.log(v)}>
      <Form className="p-6 space-y-6 bg-slate-50 min-h-screen">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white"><Cylinder size={24}/></div>
            <h2 className="text-xl font-bold text-slate-800">Check Preform ID - Detailed Entry</h2>
          </div>
          <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all">
            <Save size={18}/> Save Records
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SECTION A: PRIMARY IDENTIFICATION */}
          <Card title="Identification & Personnel" icon={<Settings size={18}/>} color="indigo">
            <InputField label="Product Type" name="productType" type="select" options={['Standard', 'Premium']} />
            <InputField label="Preform ID" name="preformId" placeholder="Auto-gen" />
            <InputField label="Process Type" name="processType" type="select" options={['Type A', 'Type B']} />
            <InputField label="Dep Mc/No" name="depMcNo" />
            <InputField label="Operator" name="operator" />
            <InputField label="Finished By" name="finishedBy" />
            <InputField label="Shift" name="shift" type="select" options={['Morning', 'Evening', 'Night']} />
            <InputField label="Storage Location" name="storageLocation" />
          </Card>

          {/* SECTION B: TIMING & PROCESS DATES */}
          <Card title="Production Timings" icon={<Clock size={18}/>} color="emerald">
             <div className="col-span-2 p-3 bg-red-50 text-red-600 text-xs font-bold rounded-lg border border-red-100">
                Please Select Correct Start, End Date and Time
             </div>
             <InputField label="Start Date" name="startDate" type="date" />
             <InputField label="Start Time" name="startTime" type="time" />
             <InputField label="End Date" name="endDate" type="date" />
             <InputField label="End Time" name="endTime" type="time" />
             <div className="col-span-2 border-t border-emerald-100 mt-2 pt-2">
                <InputField label="Core End Date (Topping)" name="coreEndDateTopping" type="date" />
                <InputField label="Core End Time (Topping)" name="coreEndTimeTopping" type="time" />
             </div>
          </Card>

          {/* SECTION C: WEIGHTS & CORE SPECS */}
          <Card title="Weights & Core Specs" icon={<Scale size={18}/>} color="amber">
            <InputField label="Th. Weight" name="thWeight" />
            <InputField label="Act. Weight" name="actWeight" />
            <InputField label="No" name="mandrelNo" />
            <InputField label="Sequence" name="sequence" />
            <InputField label="CoreWt (Target)" name="coreWtTarget" />
            <InputField label="CoreWt (Actual)" name="coreWtActual" />
            <InputField label="Overall Density" name="overallDensity" />
            <InputField label="Core Density" name="coreDensity" />
          </Card>

          {/* SECTION D: GAS & FLUCTUATION DATA */}
          <Card title="Gases & Fluctuations" icon={<Zap size={18}/>} color="purple">
            <InputField label="SiCl4_Mfc1" name="sicl4_mfc1" />
            <InputField label="SiCl4_Mfc2" name="sicl4_mfc2" />
            <InputField label="SiCl4_Mfc3" name="sicl4_mfc3" />
            <InputField label="SiCl4_Mfc4" name="sicl4_mfc4" />
            <InputField label="GeCl4 Fluctuation" name="gecl4Fluctuation" />
            <InputField label="No of GeCl4 Passes" name="noOfGecl4Passes" />
            <InputField label="Final GeCl4 Value" name="finalGecl4ValueSlpm" />
            <InputField label="Ge Core A End" name="geCoreAEndValue" />
          </Card>

          {/* SECTION E: TECHNICAL MEASUREMENTS */}
          <Card title="Technical Specs" icon={<Beaker size={18}/>} color="cyan">
            <InputField label="Zeroing (Lt)" name="zeroingValueLt" />
            <InputField label="Zeroing (Rt)" name="zeroingValueRt" />
            <InputField label="Handle OD (cm)" name="handleOdCm" />
            <InputField label="Diameter" name="diameter" />
            <InputField label="Dep Rate" name="depRate" />
            <InputField label="Elapsed Time" name="elapsedTimeMin" />
            <InputField label="Dep Time (Min)" name="depTimeMins" />
            <InputField label="Wt. w" name="wtWithMandrel" />
          </Card>

          {/* SECTION F: RM CONSUMPTION */}
          <Card title="RM Consumption" icon={<Thermometer size={18}/>} color="rose">
            <InputField label="SiCl4 (Kg)" name="rm_sicl4" />
            <InputField label="GeCl4 (Kg)" name="rm_gecl4" />
            <InputField label="O2 (M3)" name="rm_o2" />
            <InputField label="H2 (M3)" name="rm_h2" />
            <InputField label="C2H2 (m3)" name="rm_c2h2" />
            <InputField label="Scrap Reason" name="scrapReason" type="select" options={['Reason 1', 'Reason 2']} />
          </Card>

        </div>

        {/* Footer Observations */}
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
           <label className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2 block">Notes & Concerns</label>
           <Field as="textarea" name="concerns" rows="3" className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-indigo-500" placeholder="Type observations here..." />
        </div>
      </Form>
    </Formik>
  );
};

// --- HELPER UI COMPONENTS ---
const Card = ({ title, icon, color, children }) => {
  const colorMap = {
    indigo: 'border-t-indigo-500', emerald: 'border-t-emerald-500', amber: 'border-t-amber-500',
    purple: 'border-t-purple-500', cyan: 'border-t-cyan-500', rose: 'border-t-rose-500'
  };
  return (
    <div className={`bg-white p-5 rounded-2xl border border-slate-200 border-t-4 ${colorMap[color]} shadow-sm`}>
      <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold">
        {icon} <span>{title}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
  );
};

const InputField = ({ label, name, type = "text", options = [], placeholder }) => (
  <div className="space-y-1">
    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1">{label}</label>
    {type === "select" ? (
      <Field as="select" name={name} className="w-full bg-slate-50 border border-slate-200 p-2 rounded-lg text-sm outline-none focus:border-indigo-400">
        <option value="">Select...</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </Field>
    ) : (
      <Field name={name} type={type} placeholder={placeholder} className="w-full bg-slate-50 border border-slate-200 p-2 rounded-lg text-sm outline-none focus:border-indigo-400" />
    )}
  </div>
);

export default PreformEntry;