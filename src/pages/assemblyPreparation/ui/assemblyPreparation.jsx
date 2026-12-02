import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// 1. Validation Schema: Every field is marked .required()
const validationSchema = Yup.object().shape({
  startDate: Yup.string().required('Required'),
  startTime: Yup.string().required('Required'),
  latheNo: Yup.string().required('Required'),
  coreRemarks: Yup.array().min(1, 'Select at least one'),
  faultMappingDist: Yup.number().required('Required'),
  assemblyCoreId: Yup.string().required('Required'),
  ballDia: Yup.number().required('Required'),
  // ... continue for all ~50 fields
  timeLossTotal: Yup.number().required('Required'),
  coreRodLen: Yup.number().required('Required'),
});

const AssemblyPanel = () => {
  const initialValues = {
    startDate: '2014-08-27',
    startTime: '09:17:57',
    latheNo: '',
    coreRemarks: [],
    faultMappingDist: '',
    assemblyCoreId: '',
    gasCons: { straightH2: '', straightO2: '', joiningH2: '' },
    timeLoss: { co: 0, maint: 0, prod: 0, utility: 0 },
    ipq: { coreLen: '', coreDia: '', csa: '', ovality: '' },
    // Initialize all other fields...
  };

  return (
    <div className="bg-slate-100 min-h-screen p-2 md:p-6 font-sans text-xs">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => console.log("Final Assembly Data:", values)}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="max-w-[1600px] mx-auto space-y-4">
            
            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
              
              {/* SECTION 1: TIMING & IDENTIFICATION (3 Cols) */}
              <div className="lg:col-span-3 bg-white p-4 rounded-lg shadow border-t-4 border-blue-600 space-y-2">
                <h3 className="font-bold text-blue-700 uppercase mb-2">Timing & ID</h3>
                <InputRow label="Start Date" name="startDate" type="date" />
                <InputRow label="Start Time" name="startTime" type="time" />
                <InputRow label="Lathe No" name="latheNo" component="select">
                  <option value="">Select Lathe</option>
                  <option value="L1">Lathe 01</option>
                </InputRow>
                <div className="mt-4 p-2 bg-blue-50 rounded border border-blue-100">
                  <p className="font-bold mb-1">Core Remarks</p>
                  {['FEW BUBBLES', 'BUBBLES ALONG LENGTH', 'FEW DENTS'].map(opt => (
                    <label key={opt} className="flex items-center gap-2 mb-1">
                      <Field type="checkbox" name="coreRemarks" value={opt} /> {opt}
                    </label>
                  ))}
                </div>
              </div>

              {/* SECTION 2: ASSEMBLY SPECS (3 Cols) */}
              <div className="lg:col-span-3 bg-white p-4 rounded-lg shadow border-t-4 border-emerald-600 space-y-2">
                <h3 className="font-bold text-emerald-700 uppercase mb-2">Assembly Specs</h3>
                <InputRow label="Core Rod ID" name="assemblyCoreId" />
                <InputRow label="Assembly Length" name="assemblyLen" />
                <InputRow label="Ball Dia (mm)" name="ballDia" />
                <InputRow label="Top Handle" name="topHandle" component="select" />
                <InputRow label="Bottom Handle" name="bottomHandle" component="select" />
                <InputRow label="Stress Observed" name="stress" component="select" />
              </div>

              {/* SECTION 3: TIME LOSS ENTRY (4 Cols) - THE YELLOW/GREY BOX */}
              <div className="lg:col-span-4 bg-slate-200 p-4 rounded-lg shadow border border-slate-300">
                <h3 className="font-bold text-center mb-2">Time Loss Entry (Minutes)</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 bg-white p-3 rounded shadow-inner">
                  <InputRow label="CO" name="timeLoss.co" />
                  <InputRow label="Maint" name="timeLoss.maint" />
                  <InputRow label="Prod" name="timeLoss.prod" />
                  <InputRow label="Utility" name="timeLoss.utility" />
                  <div className="col-span-2 border-t pt-2 mt-2">
                    <InputRow label="Total" name="timeLoss.total" className="bg-yellow-100 font-bold" />
                  </div>
                </div>
                <div className="mt-2 space-y-1">
                  <Field as="textarea" name="intReason" placeholder="Int Reason..." className="w-full border p-1 h-12" />
                </div>
              </div>

              {/* SECTION 4: IPQ - CORE ROD HISTORY (2 Cols) - YELLOW THEME */}
              <div className="lg:col-span-2 bg-yellow-50 p-4 rounded-lg shadow border-2 border-yellow-400 space-y-2">
                <h3 className="font-bold text-yellow-800 text-center border-b border-yellow-200">IPQ HISTORY</h3>
                <InputRow label="Len (mm)" name="ipq.coreLen" vertical />
                <InputRow label="Dia (mm)" name="ipq.coreDia" vertical />
                <InputRow label="CSA (mm2)" name="ipq.csa" vertical className="bg-yellow-200" />
                <InputRow label="Ovality" name="ipq.ovality" vertical className="bg-yellow-200" />
              </div>

            </div>

            {/* SECONDARY ROW: GAS & PROCESS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Gas Consumption Table */}
              <div className="md:col-span-2 bg-white p-4 rounded-lg shadow border-l-4 border-orange-500 overflow-x-auto">
                <h3 className="font-bold text-orange-700 mb-2">Gas Consumption</h3>
                <table className="w-full text-center border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border p-1">Process</th>
                      <th className="border p-1">H2</th>
                      <th className="border p-1">O2</th>
                      <th className="border p-1">Time</th>
                      <th className="border p-1">H2 Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <GasRow label="Straightening" prefix="straight" />
                    <GasRow label="Joining" prefix="join" />
                    <GasRow label="Firepolishing" prefix="fire" />
                  </tbody>
                </table>
              </div>

              {/* Cooling Cabinet */}
              <div className="bg-indigo-50 p-4 rounded-lg shadow border-t-4 border-indigo-600">
                <h3 className="font-bold text-indigo-800 mb-2">Cooling Cabinet</h3>
                <InputRow label="Rod ID" name="coolingRodId" />
                <InputRow label="Cabinet No" name="coolingCab" component="select" />
                <button type="button" className="w-full mt-4 bg-indigo-600 text-white py-2 rounded font-bold hover:bg-indigo-700 transition">
                  Show Cabinet Area
                </button>
              </div>
            </div>

            {/* FOOTER ACTIONS */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-slate-800 p-4 rounded-lg shadow-xl text-white">
              <div className="mb-4 md:mb-0">
                {Object.keys(errors).length > 0 && (
                  <p className="text-red-400 font-bold animate-bounce text-sm">
                    ❌ ERROR: {Object.keys(errors).length} mandatory fields missing!
                  </p>
                )}
              </div>
              <div className="flex gap-4">
                <button type="button" className="px-8 py-2 bg-slate-600 hover:bg-slate-500 rounded font-bold transition">EXIT</button>
                <button type="submit" disabled={isSubmitting} className="px-12 py-2 bg-green-500 hover:bg-green-400 rounded font-bold text-slate-900 transition shadow-lg">
                  {isSubmitting ? 'SAVING...' : 'SUBMIT ASSEMBLY'}
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

// Helper for Gas Table Rows
const GasRow = ({ label, prefix }) => (
  <tr>
    <td className="border p-1 font-bold text-left">{label}</td>
    <td className="border p-1"><Field name={`gas.${prefix}H2`} className="w-full text-center" /></td>
    <td className="border p-1"><Field name={`gas.${prefix}O2`} className="w-full text-center" /></td>
    <td className="border p-1"><Field name={`gas.${prefix}Time`} className="w-full text-center" /></td>
    <td className="border p-1"><Field name={`gas.${prefix}Cons`} className="w-full text-center bg-gray-50" /></td>
  </tr>
);

// Helper for standard input rows
const InputRow = ({ label, name, vertical = false, className = "", ...props }) => (
  <div className={`flex ${vertical ? 'flex-col' : 'justify-between items-center'} gap-1`}>
    <label className="text-[10px] font-semibold text-slate-600 uppercase">{label}</label>
    <Field 
      name={name} 
      className={`border border-slate-300 rounded px-2 h-7 focus:ring-2 focus:ring-blue-400 outline-none transition-all ${vertical ? 'w-full' : 'w-32'} ${className}`} 
      {...props} 
    />
  </div>
);

export default AssemblyPanel;