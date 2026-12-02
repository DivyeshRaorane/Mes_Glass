import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const NitrogenConsumptionForm = () => {
  // Validation Schema
  const validationSchema = Yup.object().shape({
    date: Yup.date().required('Required'),
    area: Yup.string().required('Select an area'),
    operator: Yup.string().required('Operator ID is required'),
    processOrder: Yup.string().required('Required'),
    materialCode: Yup.string().required('Required'),
    batch: Yup.string().required('Required'),
    cabinetNo: Yup.string().required('Required'),
    n2Flow: Yup.number().typeError('Must be a number').required('Required'),
    consumption: Yup.number().typeError('Must be a number').required('Required'),
  });

  const initialValues = {
    date: '2024-08-27',
    area: '',
    operator: '6158',
    processOrder: '',
    materialCode: '',
    batch: '',
    cabinetNo: '',
    n2Flow: '',
    consumption: '',
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8 flex flex-col items-center font-sans">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Data Entry */}
        <div className="flex-1 p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-2">Log Entry</h2>
          
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => console.log('Form Data', values)}
          >
            {({ errors, touched }) => (
              <Form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="flex flex-col col-span-2 md:col-span-1">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Date</label>
                  <Field name="date" type="date" className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Area</label>
                  <Field as="select" name="area" className="p-2 border rounded-lg bg-white">
                    <option value="">Select Area</option>
                    <option value="A1">Production A1</option>
                    <option value="B2">Storage B2</option>
                  </Field>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Operator ID</label>
                  <Field name="operator" className="p-2 border rounded-lg" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Process Order</label>
                  <Field name="processOrder" className="p-2 border rounded-lg" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Material Code</label>
                  <Field as="select" name="materialCode" className="p-2 border rounded-lg">
                    <option value="">Select Code</option>
                    <option value="N2-001">N2-001</option>
                  </Field>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Batch</label>
                  <Field name="batch" className="p-2 border rounded-lg" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Cabinet No.</label>
                  <Field name="cabinetNo" className="p-2 border rounded-lg" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">N2 Flow</label>
                  <Field name="n2Flow" className="p-2 border rounded-lg" placeholder="m³/h" />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-slate-600 mb-1">Consumption</label>
                  <Field name="consumption" className="p-2 border rounded-lg" placeholder="kg" />
                </div>

                <div className="col-span-2 flex gap-4 mt-4">
                  <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-lg">Save Record</button>
                  <button type="button" className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-300 transition">Exit</button>
                </div>

              </Form>
            )}
          </Formik>
        </div>

        {/* Right Side: Report Section */}
        <div className="w-full md:w-80 bg-slate-50 p-8 border-l border-slate-100 flex flex-col">
          <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
            <h3 className="text-lg font-bold text-blue-800 mb-4">Generate Report</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-1">From Date</label>
                <input type="date" className="w-full p-2 border rounded text-sm" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-1">To Date</label>
                <input type="date" className="w-full p-2 border rounded text-sm" />
              </div>
              <button className="w-full py-2 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition mt-2">
                Download PDF
              </button>
            </div>
          </div>
          
          <div className="mt-auto pt-8 text-center text-slate-400 text-xs">
            System Version 1.0.0 <br/>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NitrogenConsumptionForm;