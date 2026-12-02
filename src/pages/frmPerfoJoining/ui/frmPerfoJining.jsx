import React from 'react';
import { Formik, Form, Field } from 'formik';

const PreformJoin = () => {
  const initialValues = {
    topPreform: { date: '2014-08-27', id: '', lengthBefore: '', avgDia: '', weight: '', grade: '' },
    bottomPreform: { id: '', length: '', coreLength: '', avgDia: '', weight: '', grade: '' },
    atlDia: Array(20).fill(''),
    jointEntry: { diaVariation: '', diameter: '', waviness: '', coldJoint: '', bend: '', grade: '' },
    reasonsTop: { special: '', firePolished: '', csaCorr: '', tensionCorr: '', pcrAppr: '', spInst: '' },
    // ... rest of the fields
  };

  return (
    <div className="bg-gray-300 p-4 font-sans text-xs">
      <Formik initialValues={initialValues} onSubmit={(values) => console.log(values)}>
        {({ values }) => (
          <Form className="space-y-4">
            {/* Top Row: Four Main Sections */}
            <div className="grid grid-cols-4 gap-4">
              
              {/* Section 1: For Top Preform */}
              <div className="border border-gray-400 p-2">
                <h3 className="font-bold border-b mb-2">For Top preform</h3>
                <div className="grid grid-cols-2 gap-1">
                  <label>Date</label><Field name="topPreform.date" type="date" className="border w-full" />
                  <label>Top preform ID</label><Field name="topPreform.id" className="border w-full" />
                  <label>Preform length Before Joining</label><Field name="topPreform.lengthBefore" className="border w-full" />
                  <label>Avg dia (mm)</label><Field name="topPreform.avgDia" className="border w-full" />
                </div>
              </div>

              {/* Section 2: For Bottom Preform */}
              <div className="border border-gray-400 p-2">
                <h3 className="font-bold border-b mb-2">For Bottom preform</h3>
                <div className="grid grid-cols-2 gap-1">
                  <label>Bottom preform ID</label><Field name="bottomPreform.id" className="border w-full" />
                  <label>Preform length</label><Field name="bottomPreform.length" className="border w-full" />
                  <label>Avg dia (mm)</label><Field name="bottomPreform.avgDia" className="border w-full" />
                </div>
              </div>

              {/* Section 3: ATL Dia (The 20-field list) */}
              <div className="border border-gray-400 p-2 col-span-1">
                <h3 className="font-bold mb-1">ATL Dia</h3>
                <div className="grid grid-cols-2 gap-x-2">
                  <div className="flex flex-col gap-1">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="flex justify-between">
                        <span>Dia{i + 1}</span>
                        <Field name={`atlDia[${i}]`} className="border w-12" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i + 10} className="flex justify-between">
                        <span>Dia{i + 11}</span>
                        <Field name={`atlDia[${i + 11}]`} className="border w-12" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-2 flex gap-2">
                   <button type="button" className="bg-gray-200 border px-2">Calculate</button>
                   <button type="button" className="bg-gray-200 border px-2">Optical Result</button>
                </div>
              </div>

              {/* Section 4: Reasons (Yellow Fields) */}
              <div className="border border-gray-400 p-2">
                <h3 className="italic text-gray-600">Reasons for Top ids</h3>
                <div className="space-y-1 mt-2">
                  <div className="flex justify-between gap-1">
                    <label>Special Instruction</label>
                    <Field name="reasonsTop.special" className="bg-yellow-200 border w-24" />
                  </div>
                  <div className="flex justify-between gap-1">
                    <label className="bg-pink-200 px-1">PCR Approval</label>
                    <Field name="reasonsTop.pcrAppr" className="bg-yellow-200 border w-24" />
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Row: Joint Preform Entry & Reporting */}
            <div className="grid grid-cols-3 gap-4 border-t pt-4 border-gray-500">
              <div className="col-span-1 space-y-1">
                 <h3 className="font-bold">Joint Preform Entry</h3>
                 <div className="flex justify-between">
                   <label>Joint diameter</label>
                   <Field name="jointEntry.diameter" className="border w-24" />
                 </div>
                 <div className="flex justify-between">
                   <label>Bend</label>
                   <Field name="jointEntry.bend" className="border w-24" />
                 </div>
              </div>

              <div className="col-span-2 bg-gray-200 p-4 text-center">
                 <div className="text-red-500 font-bold bg-pink-100 p-1 mb-2">
                   Please Check Whole Preform Carefully!!
                 </div>
                 <div className="flex gap-4 justify-center">
                    <button type="submit" className="bg-blue-600 text-white px-6 py-1 rounded">Submit</button>
                    <button type="button" className="bg-red-600 text-white px-6 py-1 rounded">Exit</button>
                 </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PreformJoin;