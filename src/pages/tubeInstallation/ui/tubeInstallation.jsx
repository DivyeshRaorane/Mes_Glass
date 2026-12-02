import React from 'react';
import { Formik, Form, Field } from 'formik';

const TubeInstallationPortal = () => {
  const initialValues = {
    // Installation Specs
    installationDate: '2014-08-27', sintNo: '',
    actualBlanketTop: '', actualBlanketBot: '', actualFurnaceLen: '',
    actualGroundDist: '', actualLimitSwitch: '', actualCollorLen: '',
    actualPlateDist: '', actualRefractorySize: '', actualCouplerLen: '',
    actualBlanketDensity: '', tubeNoSpec: '', installedBySpec: '',
    prevTubeBrokenOn: '2014-08-27', prevTubeBrokenDue: '',

    // Installation Entry
    soakingFurnaceNo: '', entryDate: '2014-08-27', shift: '',
    tubeNoEntry: '', tubeType: '', installedByEntry: 'RIZWAN AHMI',
    prevTubeBrokenDateEntry: '2014-08-27', prevTubeBrokenReasonEntry: '',

    // Footer details
    furnaceUsed: '', furnaceMake: '', thermocoupleUsed: '',
    thermocoupleMake: '', insulationType: '', showReport: false
  };

  const setValues = [
    { label: "BLANKET SIZE(TOP) in cms", val: "100" },
    { label: "BLANKET SIZE (BOT) in cms", val: "100" },
    { label: "FURNACE LENGTH in cm", val: "92.5" },
    { label: "GROUND DISTANCE in cm", val: "17.5 +/- 0.5" },
    { label: "LIMIT SWITCH DIST in mm", val: "3450 +/- 10" },
    { label: "COLLOR LENGTH in cms", val: "10" },
    { label: "PLATE 2 FURNACE DIST. in cm", val: "137 +/- 0.5" },
    { label: "REFRACTORY SIZE in cms", val: "26.5" },
    { label: "COUPLER LENGTH in cms", val: "180" },
    { label: "BLANKET DENSITY in gm/cm3", val: "0.124" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-8 border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Tube Installation Management</h1>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Specs Verification & Entry System</p>
        </header>

        <Formik initialValues={initialValues} onSubmit={(v) => console.log(v)}>
          <Form className="grid grid-cols-12 gap-8">
            
            {/* LEFT: TUBE INSTALLATION SPECS */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-sm font-black text-indigo-600 uppercase tracking-widest">Installation Specs</h2>
                  <div className="flex gap-4">
                    <InputField label="Date of Installation" name="installationDate" type="date" sm />
                    <InputField label="Sint No." name="sintNo" as="select" sm />
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-x-6 gap-y-2 mb-6">
                  <div className="col-span-6 text-[10px] font-black text-slate-400 uppercase">Parameter</div>
                  <div className="col-span-3 text-[10px] font-black text-slate-400 uppercase text-center">Set Value</div>
                  <div className="col-span-3 text-[10px] font-black text-slate-400 uppercase text-center">Actual Value</div>
                  
                  {setValues.map((item, idx) => (
                    <React.Fragment key={idx}>
                      <div className="col-span-6 py-2 text-xs font-bold text-slate-600 border-b border-slate-50 flex items-center">{item.label}</div>
                      <div className="col-span-3 py-2 text-center text-xs font-mono bg-slate-50 border-b border-slate-50 flex items-center justify-center">{item.val}</div>
                      <div className="col-span-3 py-1">
                        <Field name={`actual_${idx}`} className="w-full border border-slate-200 rounded px-2 py-1 text-sm focus:border-indigo-500 outline-none" />
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                  <InputField label="Tube No." name="tubeNoSpec" />
                  <InputField label="Installed By" name="installedBySpec" as="select" />
                  <InputField label="Previous Tube Broken On" name="prevTubeBrokenOn" type="date" />
                  <InputField label="Previous Tube Broken Due To" name="prevTubeBrokenDue" component="textarea" rows="2" />
                </div>
              </section>
            </div>

            {/* RIGHT: INSTALLATION ENTRY & FOOTER */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <section className="bg-white rounded-2xl shadow-sm border-t-4 border-rose-500 p-6">
                <h2 className="text-rose-600 text-sm font-black uppercase mb-6 tracking-widest">Soaking Tube Entry</h2>
                <div className="space-y-4">
                  <InputField label="Soaking Furnace No." name="soakingFurnaceNo" as="select" />
                  <InputField label="Installation Date" name="entryDate" type="date" />
                  <InputField label="Shift" name="shift" as="select" />
                  <InputField label="Tube No" name="tubeNoEntry" />
                  <InputField label="Tube Type" name="tubeType" as="select" />
                  <InputField label="Installed By" name="installedByEntry" as="select" />
                  <InputField label="Prev Tube Broken Date" name="prevTubeBrokenDateEntry" type="date" />
                  <InputField label="Prev Tube Broken Reason" name="prevTubeBrokenReasonEntry" component="textarea" rows="3" />
                  
                  <div className="flex gap-3 pt-4">
                    <button type="submit" className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-all uppercase text-xs">Submit Entry</button>
                    <button type="button" className="flex-1 bg-slate-100 text-slate-500 font-bold py-3 rounded-xl hover:bg-slate-200 transition-all uppercase text-xs">Exit</button>
                  </div>
                </div>
              </section>

              {/* Hardware Details Section */}
              <section className="bg-slate-800 text-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-slate-400 text-[10px] font-black uppercase mb-4 tracking-widest">Hardware & Insulation</h2>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <InputField label="Furnace Used" name="furnaceUsed" as="select" dark sm />
                    <InputField label="Furnace Make" name="furnaceMake" dark sm />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <InputField label="Thermocouple" name="thermocoupleUsed" as="select" dark sm />
                    <InputField label="Make" name="thermocoupleMake" dark sm />
                  </div>
                  <InputField label="Insulation Type" name="insulationType" as="select" dark sm />
                  
                  <label className="flex items-center gap-2 pt-2 cursor-pointer">
                    <Field type="checkbox" name="showReport" className="w-4 h-4 rounded border-slate-700 bg-slate-900" />
                    <span className="text-[10px] font-bold uppercase text-slate-400">Include in Report</span>
                  </label>
                </div>
              </section>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

const InputField = ({ label, sm, dark, className, ...props }) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className={`font-black uppercase tracking-tighter ${dark ? 'text-slate-500' : 'text-slate-400'} ${sm ? 'text-[9px]' : 'text-[11px]'}`}>
      {label}
    </label>
    <Field
      className={`
        w-full transition-all duration-200 outline-none rounded-lg border
        ${dark ? 'bg-slate-900 border-slate-700 text-white focus:border-indigo-400' : 'bg-white border-slate-200 text-slate-800 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'}
        ${sm ? 'py-1.5 px-3 text-xs' : 'py-2.5 px-4 text-sm'}
        ${className}
      `}
      {...props}
    />
  </div>
);

export default TubeInstallationPortal;