import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

// 1. Validation Schema - All fields mandatory
const validationSchema = Yup.object().shape({
  preformId: Yup.string().required('Required'),
  depLatheNo: Yup.string().required('Required'),
  coreRodLen: Yup.number().required('Required'),
  targetDepositionWt: Yup.number().required('Required'),
  startDate: Yup.string().required('Required'),
  depLen: Yup.number().required('Required'),
  actionTaken: Yup.string().required('Required'),
  // Add all other keys here...
});

const SOCDeposition = () => {
  const initialValues = {
    preformId: '', depLatheNo: '', spindle: '', coreRodLen: '', burnerDist: '',
    extraWeight: '', targetDepositionWt: '', startDate: '2014-08-27', startTime: '09:18:21',
    depLen: '', actionTaken: '', actionH2: '', actionO2: '',
    recipeCorrections: [], silicaFactors: { degussa: 0, sterlite1: 0 }
  };

  return (
    <div className="bg-[#d4d0c8] min-h-screen p-4 font-sans text-[11px]">
      <div className="max-w-[1400px] mx-auto bg-[#d4d0c8] border-2 border-white shadow-md">
        
        {/* Tab Header Simulation */}
        <div className="flex bg-gray-300 border-b border-gray-500 text-[10px]">
          <div className="px-4 py-1 bg-[#d4d0c8] border-x border-t border-gray-600 font-bold">Production Entry</div>
          <div className="px-4 py-1 border-r border-gray-400">Time Loss Entry</div>
          <div className="px-4 py-1 border-r border-gray-400">Internal Break</div>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => console.log(values)}
        >
          {({ errors, touched }) => (
            <Form className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* COLUMN 1: Basic Production Data */}
              <div className="space-y-1">
                <FormRow label="Preform ID" name="preformId" component="select" />
                <FormRow label="Dep Lathe No." name="depLatheNo" component="select" />
                <FormRow label="Core Rod Len (mm)" name="coreRodLen" color="bg-yellow-50" />
                <FormRow label="Extra Weight (gms)" name="extraWeight" color="bg-orange-200" />
                <FormRow label="Target Deposition Wt" name="targetDepositionWt" color="bg-yellow-400 font-bold" />
                <FormRow label="Soot Dia (mm)" name="sootDia" />
                <FormRow label="Density (g/cc)" name="density" />
                <FormRow label="Remarks" name="remarks" component="select" />
              </div>

              {/* COLUMN 2: Timing & Deposition */}
              <div className="space-y-1">
                <FormRow label="Start Date" name="startDate" type="date" />
                <FormRow label="Start Time" name="startTime" type="time" />
                <FormRow label="Dep Len (mm)" name="depLen" color="bg-yellow-100" />
                <FormRow label="SiCl4 Consumption" name="sicl4Cons" />
                <FormRow label="O2 Consumption" name="o2Cons" />
                <FormRow label="Assembly Weight" name="assemblyWt" color="bg-yellow-100" />
                <FormRow label="Km Loss" name="kmLoss" color="bg-yellow-200" />
              </div>

              {/* COLUMN 3: Action Taken & Pressure Purging */}
              <div className="space-y-4">
                <div className="border border-gray-500 p-2 relative">
                  <span className="absolute -top-2 left-2 bg-[#d4d0c8] px-1 font-bold">Action Taken</span>
                  <Field as="textarea" name="actionTaken" className="w-full h-16 border border-gray-400" />
                  <div className="flex gap-2 mt-2">
                    <label>H2</label><Field name="actionH2" className="w-full border" />
                    <label>O2</label><Field name="actionO2" className="w-full border" />
                  </div>
                </div>

                <div className="border border-gray-500 p-2 relative">
                  <span className="absolute -top-2 left-2 bg-[#d4d0c8] px-1 font-bold">Pressure Purging</span>
                  <div className="grid grid-cols-3 gap-1 text-center">
                    <label>H2 (m3)</label><label>O2 (m3)</label><label>SiCl4 (kg)</label>
                    <Field name="purgH2" className="border w-full" />
                    <Field name="purgO2" className="border w-full" />
                    <Field name="purgSi" className="border w-full" />
                  </div>
                </div>
              </div>

              {/* COLUMN 4: Corrections & Silica Table */}
              <div className="space-y-4">
                <div className="border border-gray-500 p-2 h-32 overflow-y-auto bg-white">
                  <p className="font-bold text-blue-800 border-b mb-1">Recipe Corrections</p>
                  {['RECIPE CORRECTION DONE', 'PROCESS AUDIT DONE', 'CCC RELATED WORK'].map(task => (
                    <label key={task} className="flex items-center gap-2 mb-1">
                      <Field type="checkbox" name="recipeCorrections" value={task} />
                      {task}
                    </label>
                  ))}
                </div>

                <table className="w-full border-collapse border border-gray-600 bg-white">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border border-gray-600 p-1">Silica Type</th>
                      <th className="border border-gray-600 p-1">Factor</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border p-1">DEGUSSA</td><td className="border p-1"><Field name="silicaFactors.degussa" className="w-full" /></td></tr>
                    <tr><td className="border p-1">STERLITE-100</td><td className="border p-1"><Field name="silicaFactors.sterlite1" className="w-full" /></td></tr>
                  </tbody>
                </table>

                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-gray-300 border-2 border-white shadow-sm font-bold py-1">SUBMIT</button>
                  <button type="button" className="flex-1 bg-gray-300 border-2 border-white shadow-sm font-bold py-1">EXIT</button>
                </div>
              </div>

              {/* Global Error Message */}
              {Object.keys(errors).length > 0 && (
                <div className="col-span-full text-red-600 font-bold bg-red-100 p-2 border border-red-600 text-center">
                  Error: {Object.keys(errors).length} mandatory fields are missing.
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// Sub-component for form rows to maintain industrial alignment
const FormRow = ({ label, name, color = "bg-white", ...props }) => (
  <div className="flex justify-between items-center gap-2">
    <label className="font-bold text-gray-800 leading-tight w-1/2">{label}</label>
    <Field 
      name={name} 
      className={`border border-gray-500 h-5 px-1 w-1/2 focus:bg-blue-50 outline-none ${color}`} 
      {...props} 
    />
  </div>
);

export default SOCDeposition;