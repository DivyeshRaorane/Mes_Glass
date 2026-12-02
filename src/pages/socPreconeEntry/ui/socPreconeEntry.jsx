import React from 'react';
import { Formik, Form, Field } from 'formik';

const SOCPreconeEntry = () => {
  const initialValues = {
    preformId: '',
    entryDate: '2024-08-27',
    operatorId: '',
    actualInsertion: '',
    outerDiaBot: '',
    outerDia15cm: '',
    difference: '',
    jointCondition: '',
    sampleForOh: '',
    preformInsertionVsl: '',
    instruction: '',
    remarks: '',
    bottomCorerodJoint: '',
    bconeTdia: '',
    bconeBdia: '',
    bconeLen: '',
    bconeStatus: '',
    reportFrom: '2014-08-27',
    reportTo: '2014-08-27',
    processType: '',
    socDep: '',
    depRate1: '',
    depRate2: '',
    preid: '',
    csa1: '',
    csa2: '',
    length1: '',
    length2: '',
    weight1: '',
    weight2: '',
    depTime1: '',
    depTime2: '',
    spindle1: '',
    spindle2: '',
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <Formik initialValues={initialValues} onSubmit={(v) => console.log(v)}>
          {({ values }) => (
            <Form className="grid grid-cols-12 gap-6">
              
              {/* LEFT SECTION: SOC Precone Entry */}
              <div className="col-span-12 lg:col-span-8 space-y-6">
                <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                  <div className="border-b border-slate-100 pb-4 mb-6">
                    <h2 className="text-lg font-bold text-slate-700 uppercase tracking-tight">SOC Precone Entry</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {/* Main Inputs */}
                    <div className="space-y-3">
                      <InputField label="Preform ID" name="preformId" as="select" />
                      <InputField label="Entry Date" name="entryDate" type="date" />
                      <InputField label="Operator ID" name="operatorId" />
                      <InputField label="Actual Preform Insertion (cm)" name="actualInsertion" />
                      <InputField label="Preform Outer Dia at Bot Joint" name="outerDiaBot" />
                      <InputField label="Preform OD at 15 cm from Bot Joint" name="outerDia15cm" />
                      <InputField label="Difference" name="difference" className="bg-green-50 border-green-200" />
                      <InputField label="Joint Condition" name="jointCondition" as="select" />
                      <InputField label="Sample for OH" name="sampleForOh" as="select" />
                      <InputField label="Preform Insertion in VSL for Cone Making" name="preformInsertionVsl" />
                    </div>

                    {/* Right Side Inputs (Corerod/Bcone) */}
                    <div className="space-y-4">
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <InputField label="Bottom Corerod Joint" name="bottomCorerodJoint" as="select" />
                        <div className="grid grid-cols-1 gap-3 mt-3">
                          <InputField label="BCONE_TDIA" name="bconeTdia" />
                          <InputField label="BCONE_BDIA" name="bconeBdia" />
                          <InputField label="BCONE_LEN" name="bconeLen" />
                          <InputField label="BCONE_STATUS" name="bconeStatus" as="select" />
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-md transition-all">SAVE</button>
                        <button type="button" className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 font-bold py-3 rounded-lg transition-all uppercase">Exit</button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Instruction & Remarks */}
                  <div className="mt-6 space-y-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-green-600 uppercase">Instruction</label>
                      <Field name="instruction" className="w-full bg-yellow-50 border border-yellow-200 p-3 rounded text-sm text-slate-700" />
                    </div>
                    <InputField label="Remarks" name="remarks" component="textarea" rows="2" />
                  </div>
                </section>
              </div>

              {/* RIGHT SECTION: Report & CSA */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                
                {/* Report Section */}
                <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
                  <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Report for Pre Cone Entry</h3>
                  <div className="space-y-3">
                    <InputField label="From" name="reportFrom" type="date" />
                    <InputField label="To" name="reportTo" type="date" />
                    <button type="button" className="w-full bg-slate-800 text-white py-2 rounded font-bold hover:bg-slate-900 transition-colors uppercase text-sm mt-2">Report</button>
                  </div>
                </section>

                {/* CSA Calculation Section */}
                <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
                  <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 border-b pb-2">CSA Calculation for Dual Lathe</h3>
                  
                  <div className="flex gap-1 mb-4">
                    <button type="button" className="flex-1 bg-cyan-100 text-cyan-800 py-1.5 rounded font-bold text-xs uppercase border border-cyan-200">Spindle 1 Data</button>
                    <button type="button" className="flex-1 bg-cyan-100 text-cyan-800 py-1.5 rounded font-bold text-xs uppercase border border-cyan-200">Spindle 2 Data</button>
                  </div>

                  <div className="space-y-3">
                    <InputField label="Process Type" name="processType" as="select" sm />
                    
                    {/* Multi-column Spindle Inputs */}
                    <div className="grid grid-cols-12 gap-2 items-end">
                      <div className="col-span-6"><InputField label="SOC Dep" name="socDep" as="select" sm /></div>
                      <div className="col-span-3"><label className="text-[10px] block text-center font-bold text-slate-400">S1</label><Field name="spindle1" className="w-full border rounded p-1 text-sm text-center" /></div>
                      <div className="col-span-3"><label className="text-[10px] block text-center font-bold text-slate-400">S2</label><Field name="spindle2" className="w-full border rounded p-1 text-sm text-center" /></div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <InputField label="Dep Rate" name="depRate1" sm />
                      <InputField label=" " name="depRate2" sm />
                    </div>
                    
                    <InputField label="Preid" name="preid" sm />

                    <div className="grid grid-cols-2 gap-2">
                      <InputField label="CSA" name="csa1" sm />
                      <InputField label=" " name="csa2" sm />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <InputField label="Length" name="length1" as="select" sm />
                      <InputField label=" " name="length2" as="select" sm />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <InputField label="Weight" name="weight1" sm />
                      <InputField label=" " name="weight2" sm />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <InputField label="DEP Time" name="depTime1" sm />
                      <InputField label=" " name="depTime2" sm />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <button type="button" className="bg-slate-100 border border-slate-300 text-slate-700 py-2 rounded font-bold text-xs hover:bg-slate-200 transition-all uppercase">Check CSA</button>
                    <button type="button" className="bg-slate-100 border border-slate-300 text-slate-700 py-2 rounded font-bold text-xs hover:bg-slate-200 transition-all uppercase">Assembly WIP</button>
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

const InputField = ({ label, name, sm, className, ...props }) => (
  <div className="flex flex-col gap-1">
    <label className={`font-bold text-slate-500 ${sm ? 'text-[10px]' : 'text-xs'} uppercase`}>{label}</label>
    <Field
      name={name}
      className={`border border-slate-200 rounded bg-white px-3 py-2 text-slate-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all ${sm ? 'py-1 text-sm' : ''} ${className}`}
      {...props}
    />
  </div>
);

export default SOCPreconeEntry;