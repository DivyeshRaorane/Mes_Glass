import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Validation Schema
const PreparationSchema = Yup.object().shape({
  entryDate: Yup.date().required('Required'),
  latheNo: Yup.string().required('Select Lathe No'),
  technician: Yup.string().required('Select Technician'),
  ballDia1: Yup.number().typeError('Must be a number').required('Required'),
  ballDia2: Yup.number().typeError('Must be a number').required('Required'),
  hydrogenFlows: Yup.number().required('Required'),
  oxygenFlows: Yup.number().required('Required'),
  h2Batch: Yup.string().required('Select H2 Batch'),
  o2Batch: Yup.string().required('Select O2 Batch'),
});

const TopHandlePreparation = () => {
  const initialValues = {
    entryDate: new Date().toISOString().split('T')[0],
    report: false,
    latheNo: '',
    technician: '',
    ballDia1: '',
    ballDia2: '',
    remarks: '',
    hydrogenFlows: '',
    oxygenFlows: '',
    fabTime: '',
    h2Consumption: '',
    h2Batch: '',
    o2Consumption: '',
    o2Batch: '',
    firePolishDone: true,
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 flex justify-center items-start">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 p-6">
          <h2 className="text-xl font-bold text-white tracking-wide uppercase">
            Top Handle Preparation Entry
          </h2>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={PreparationSchema}
          onSubmit={(values) => console.log('Form Data:', values)}
        >
          {({ values, errors, touched }) => (
            <Form className="p-8 space-y-6">
              
              {/* Top Row: Date & Report */}
              <div className="flex flex-wrap gap-6 items-end border-b pb-6 border-slate-100">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Entry Date</label>
                  <Field 
                    name="entryDate" 
                    type="date" 
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="flex items-center space-x-3 pb-3">
                  <Field name="report" type="checkbox" className="w-5 h-5 accent-blue-600 cursor-pointer" />
                  <label className="text-sm font-medium text-slate-600">Include Report</label>
                </div>
              </div>

              {/* Grid Section for Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                
                {/* Column 1 */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Lathe No.</label>
                    <Field as="select" name="latheNo" className="w-full p-2.5 rounded-lg border border-slate-300 bg-white">
                      <option value="">Select Lathe</option>
                      <option value="L-01">L-01</option>
                      <option value="L-02">L-02</option>
                    </Field>
                    <ErrorMessage name="latheNo" component="div" className="text-red-500 text-xs mt-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Ball Dia 1</label>
                      <Field name="ballDia1" placeholder="0.00" className="w-full p-2.5 rounded-lg border border-slate-300" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Ball Dia 2</label>
                      <Field name="ballDia2" placeholder="0.00" className="w-full p-2.5 rounded-lg border border-slate-300" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hydrogen Flows</label>
                    <Field name="hydrogenFlows" className="w-full p-2.5 rounded-lg border border-slate-300" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Fab Time (min)</label>
                    <Field name="fabTime" className="w-full p-2.5 rounded-lg border border-slate-300" />
                  </div>
                </div>

                {/* Column 2 */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Technician</label>
                    <Field as="select" name="technician" className="w-full p-2.5 rounded-lg border border-slate-300 bg-white">
                      <option value="">Select Staff</option>
                      <option value="John Doe">John Doe</option>
                      <option value="Jane Smith">Jane Smith</option>
                    </Field>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Remarks</label>
                    <Field name="remarks" className="w-full p-2.5 rounded-lg border border-slate-300" placeholder="Optional notes..." />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Oxygen Flows</label>
                    <Field name="oxygenFlows" className="w-full p-2.5 rounded-lg border border-slate-300" />
                  </div>
                </div>
              </div>

              {/* Consumption Section */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Gas Consumption & Batches</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex space-x-2">
                    <Field name="h2Consumption" placeholder="H2 Qty" className="w-1/3 p-2.5 rounded-lg border border-slate-300" />
                    <Field as="select" name="h2Batch" className="w-2/3 p-2.5 rounded-lg border border-slate-300 bg-white">
                      <option value="">Select H2 Batch</option>
                      <option value="B-990">B-990</option>
                    </Field>
                  </div>
                  <div className="flex space-x-2">
                    <Field name="o2Consumption" placeholder="O2 Qty" className="w-1/3 p-2.5 rounded-lg border border-slate-300" />
                    <Field as="select" name="o2Batch" className="w-2/3 p-2.5 rounded-lg border border-slate-300 bg-white">
                      <option value="">Select O2 Batch</option>
                      <option value="OX-44">OX-44</option>
                    </Field>
                  </div>
                </div>
              </div>

              {/* Checkbox & Buttons */}
              <div className="flex flex-col md:flex-row md:items-center justify-between pt-4 gap-6">
                <div className="flex items-center space-x-3">
                  <Field name="firePolishDone" type="checkbox" className="w-6 h-6 accent-green-600 cursor-pointer" />
                  <label className="font-bold text-slate-700 uppercase text-sm">Fire Polish Done</label>
                </div>

                <div className="flex space-x-4">
                  <button type="button" className="px-8 py-2.5 rounded-lg font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                    EXIT
                  </button>
                  <button type="submit" className="px-10 py-2.5 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200 transition-all active:scale-95">
                    SUBMIT ENTRY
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

export default TopHandlePreparation;