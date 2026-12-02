import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

// 1. Schema: All fields mandatory
const validationSchema = Yup.object().shape({
  date: Yup.string().required('Required'),
  doneBy: Yup.string().required('Required'),
  prefJoiningMo: Yup.string().required('Required'),
  preformIdTop: Yup.string().required('Required'),
  lhsPrefLen: Yup.number().required('Required'),
  // Add other fields here...
  atlDiaLHS: Yup.array().of(Yup.string().required('')).length(10),
  atlDiaRHS: Yup.array().of(Yup.string().required('')).length(10),
});

const PreformJoining = () => {
  const initialValues = {
    date: '2026-03-29',
    doneBy: '',
    prefJoiningMo: '',
    preformIdTop: '',
    lhsPrefLen: '',
    atlDiaLHS: Array(10).fill(''),
    atlDiaRHS: Array(10).fill(''),
    remarks: '',
  };

  return (
    <div className="bg-slate-50 min-h-screen p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-4">
          <h1 className="text-white text-xl font-bold tracking-wide uppercase">Preform Joining Control Panel</h1>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => console.log(values)}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="p-6">
              {/* Responsive Grid System */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Column 1: LHS Parameters (Blue Theme) */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 space-y-3">
                  <h3 className="text-blue-800 font-bold border-b border-blue-200 pb-1 mb-2">LHS Parameters</h3>
                  <FormRow label="Date" name="date" type="date" color="blue" />
                  <FormRow label="Done By" name="doneBy" component="select" color="blue">
                    <option value="">Select Personnel</option>
                    <option value="admin">Admin</option>
                  </FormRow>
                  <FormRow label="Joining M/c" name="prefJoiningMo" component="select" color="blue" />
                  <div className="h-px bg-blue-200 my-2" />
                  <FormRow label="LHS Length" name="lhsPrefLen" color="blue" />
                  <FormRow label="LHS Dia Var" name="lhsAtlDiaVar" color="blue" />
                  <FormRow label="H2 Flow" name="btmH2" color="blue" />
                  <FormRow label="O2 Flow" name="btmO2" color="blue" />
                </div>

                {/* Column 2: RHS & Remarks (Emerald Theme) */}
                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100 space-y-3">
                  <h3 className="text-emerald-800 font-bold border-b border-emerald-200 pb-1 mb-2">RHS Parameters</h3>
                  <FormRow label="Preform ID Bot" name="idBottom" component="select" color="emerald" />
                  <FormRow label="RHS Length" name="rhsLen" color="emerald" />
                  <FormRow label="RHS Dia Var" name="rhsAtlVar" color="emerald" />
                  
                  <div className="mt-4">
                    <label className="block text-emerald-900 font-medium mb-1">Process Remarks</label>
                    <Field as="textarea" name="remarks" className="w-full border border-emerald-200 rounded p-2 h-24 focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                </div>

                {/* Column 3: ATL Measurement (Amber Theme) */}
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                  <h3 className="text-amber-800 font-bold border-b border-amber-200 pb-1 mb-2">ATL Measurements</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-amber-700 text-center">LHS DIA</p>
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between gap-1">
                          <span className="text-[10px]">D{i+1}</span>
                          <Field name={`atlDiaLHS[${i}]`} className="w-full border border-amber-200 rounded px-1 h-6" />
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-amber-700 text-center">RHS DIA</p>
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between gap-1">
                          <span className="text-[10px]">D{i+1}</span>
                          <Field name={`atlDiaRHS[${i}]`} className="w-full border border-amber-200 rounded px-1 h-6" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 4: Reporting & Actions (Purple Theme) */}
                <div className="flex flex-col gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 space-y-3">
                    <h3 className="text-purple-800 font-bold border-b border-purple-200 pb-1">Report Selection</h3>
                    <FormRow label="From" name="fromDate" type="date" color="purple" />
                    <FormRow label="To" name="toDate" type="date" color="purple" />
                    <button type="button" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded transition shadow-md">
                      Generate Report
                    </button>
                  </div>
                  
                  <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 flex flex-col gap-2">
                    <button type="button" className="w-full bg-white border border-slate-300 hover:bg-slate-50 py-2 rounded font-medium transition">
                      Export to Excel
                    </button>
                    <button type="button" className="w-full bg-slate-700 hover:bg-slate-800 text-white py-2 rounded font-medium transition">
                      Reset Machine
                    </button>
                  </div>
                </div>
              </div>

              {/* Form Footer / Submit Area */}
              <div className="mt-8 border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-sm">
                  {Object.keys(errors).length > 0 && (
                    <p className="text-red-500 animate-pulse font-bold">
                      ⚠ Please fill out all mandatory fields.
                    </p>
                  )}
                </div>
                <div className="flex gap-4">
                  <button type="button" className="px-8 py-3 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 font-bold transition">
                    EXIT
                  </button>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="px-12 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-200 transition-transform active:scale-95"
                  >
                    {isSubmitting ? 'Submitting...' : 'SUBMIT DATA'}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// Enhanced Responsive Row Component
const FormRow = ({ label, name, color, ...props }) => {
  const colorMap = {
    blue: "focus:ring-blue-500 border-blue-200 text-blue-900",
    emerald: "focus:ring-emerald-500 border-emerald-200 text-emerald-900",
    purple: "focus:ring-purple-500 border-purple-200 text-purple-900",
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <label className="text-[11px] font-semibold uppercase tracking-tight text-slate-600 whitespace-nowrap">
        {label}
      </label>
      <Field 
        name={name} 
        className={`w-full sm:w-32 h-8 px-2 text-[12px] border rounded shadow-sm outline-none transition-all ${colorMap[color] || "border-slate-300"}`} 
        {...props} 
      />
    </div>
  );
};

export default PreformJoining;