import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

// 1. Validation Schema: Ensuring strict data entry
const validationSchema = Yup.object().shape({
  preformId: Yup.string().required('Required'),
  startDate: Yup.string().required('Required'),
  startTime: Yup.string().required('Required'),
  furnacePosition: Yup.number().required('Required'),
  furnaceSpeed: Yup.number().required('Required'),
  setDia: Yup.number().required('Required'),
  preformDia: Yup.array().of(Yup.string().required('')).length(20),
  gasType: Yup.string().required('Required'),
  gasConsumption: Yup.number().required('Required'),
});

const StretchingEntry = () => {
  const initialValues = {
    preformId: '',
    startDate: '2026-03-29',
    startTime: '17:40:00',
    furnacePosition: '',
    furnaceSpeed: '',
    kgValue: '',
    diaOffset: '',
    setDia: '',
    dropTemp: '',
    stretchTemp: '',
    ramp2Temp: '',
    furnacePower: '',
    finalTemp: '',
    anealTemp: '',
    squareLength: '',
    opr: '',
    preformDia: Array(20).fill(''),
    gasType: '',
    gasConsumption: '',
    mainDiffuser: '',
    bottomPlate: '',
    additionalDiffuser: '',
    capacitorBox: '',
    pyrometer: '',
    annealer: '',
    maxDia: '',
    minDia: '',
    forDiaSpeedData: false
  };

  return (
    <div className="bg-slate-50 min-h-screen p-4 md:p-10 font-sans text-xs">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">
              STRETCHING <span className="text-pink-600">DIAMETER</span>
            </h1>
            <p className="text-slate-500 font-medium">Production Control & Quality Entry</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
              <span className="block text-[10px] text-slate-400 uppercase font-bold">System Status</span>
              <span className="text-emerald-500 font-bold flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Online
              </span>
            </div>
          </div>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => console.log("Stretching Data Submitted:", values)}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Column 1: Furnace & Thermal Profile (Indigo Theme) */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <h3 className="text-indigo-600 font-black uppercase tracking-wider border-b pb-2 mb-4">Thermal Profile</h3>
                  <FormRow label="Preform ID" name="preformId" component="select" theme="indigo" />
                  <FormRow label="Start Date" name="startDate" type="date" theme="indigo" />
                  <FormRow label="Start Time" name="startTime" type="time" theme="indigo" />
                  
                  <div className="grid grid-cols-2 gap-2">
                    <FormRow label="Furnace Pos" name="furnacePosition" theme="indigo" />
                    <FormRow label="KG Value" name="kgValue" theme="indigo" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <FormRow label="Furnace Speed" name="furnaceSpeed" theme="indigo" />
                    <FormRow label="Dia Offset" name="diaOffset" theme="indigo" />
                  </div>

                  <div className="h-px bg-slate-100 my-4" />

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <FormRow label="Set Dia" name="setDia" theme="indigo" />
                    <FormRow label="Drop Temp" name="dropTemp" theme="indigo" />
                    <FormRow label="Stretch Temp" name="stretchTemp" theme="indigo" />
                    <FormRow label="Ramp2 Temp" name="ramp2Temp" theme="indigo" />
                    <FormRow label="Furnace Power" name="furnacePower" theme="indigo" />
                    <FormRow label="Final Temp" name="finalTemp" theme="indigo" />
                  </div>
                </section>

                {/* Column 2: Diameter Entry (Amber/Gold Theme) */}
                <section className="bg-amber-50/50 p-6 rounded-2xl shadow-sm border border-amber-100 space-y-4">
                  <h3 className="text-amber-700 font-black uppercase tracking-wider border-b border-amber-200 pb-2 mb-4 text-center">Diameter Matrix</h3>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <React.Fragment key={i}>
                        <div className="flex items-center gap-2">
                          <span className="w-5 text-amber-500 font-bold text-[10px]">{i + 1}</span>
                          <Field name={`preformDia[${i}]`} className="w-full bg-white border border-amber-200 rounded-lg h-8 px-2 focus:ring-2 focus:ring-amber-400 outline-none transition-all shadow-sm" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-5 text-amber-500 font-bold text-[10px]">{i + 11}</span>
                          <Field name={`preformDia[${i + 10}]`} className="w-full bg-white border border-amber-200 rounded-lg h-8 px-2 focus:ring-2 focus:ring-amber-400 outline-none transition-all shadow-sm" />
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-white rounded-xl border border-amber-100 flex gap-4">
                    <FormRow label="MAX" name="maxDia" theme="amber" vertical />
                    <FormRow label="MIN" name="minDia" theme="amber" vertical />
                  </div>
                </section>

                {/* Column 3: Components & Consumption (Slate Theme) */}
                <section className="space-y-6">
                  <div className="bg-slate-800 p-6 rounded-2xl shadow-xl text-white space-y-4">
                    <h3 className="text-slate-400 font-black uppercase tracking-wider border-b border-slate-700 pb-2">Gas Metrics</h3>
                    <FormRow label="Gas Type" name="gasType" component="select" dark />
                    <FormRow label="Consumption" name="gasConsumption" dark />
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
                    <h3 className="text-slate-600 font-black uppercase tracking-wider border-b pb-2">Hardware Check</h3>
                    <FormRow label="Main Diffuser" name="mainDiffuser" />
                    <FormRow label="Bottom Plate" name="bottomPlate" />
                    <FormRow label="Pyrometer" name="pyrometer" />
                    <FormRow label="Annealer" name="annealer" />
                    <div className="flex items-center gap-3 pt-4 p-3 bg-slate-50 rounded-xl">
                      <Field type="checkbox" name="forDiaSpeedData" className="w-5 h-5 accent-pink-600" />
                      <label className="font-bold text-slate-700">Flag for Dia/Speed Data</label>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3 pt-4">
                    <button type="submit" disabled={isSubmitting} className="w-full bg-pink-600 hover:bg-pink-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-pink-200 transition-all active:scale-95 uppercase tracking-widest">
                      {isSubmitting ? 'Processing...' : 'Submit Entry'}
                    </button>
                    <button type="button" className="w-full bg-white border border-slate-200 text-slate-500 font-bold py-3 rounded-2xl hover:bg-slate-50 transition-all uppercase tracking-widest text-[10px]">
                      Exit System
                    </button>
                  </div>
                </section>
              </div>

              {/* Validation Feedback */}
              {Object.keys(errors).length > 0 && (
                <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 bg-red-600 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="font-black leading-tight uppercase">Incomplete Form</p>
                    <p className="opacity-80 text-[10px]">Please fill all mandatory production fields.</p>
                  </div>
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// Modern Row Helper
const FormRow = ({ label, name, theme = "slate", vertical = false, dark = false, ...props }) => {
  const themes = {
    indigo: "focus:ring-indigo-500 border-slate-200",
    amber: "focus:ring-amber-500 border-amber-200 text-center",
    slate: "focus:ring-slate-500 border-slate-200"
  };

  return (
    <div className={`flex ${vertical ? 'flex-col' : 'justify-between items-center'} gap-1`}>
      <label className={`font-black text-[10px] uppercase tracking-tighter ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
        {label}
      </label>
      <Field 
        name={name} 
        className={`h-9 px-3 rounded-xl border transition-all outline-none text-xs font-bold shadow-sm 
          ${vertical ? 'w-full' : 'w-32'} 
          ${dark ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500' : `bg-white text-slate-800 ${themes[theme]}`}
        `} 
        {...props} 
      />
    </div>
  );
};

export default StretchingEntry;