import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Validation Schema
const RootCauseSchema = Yup.object().shape({
  preformId: Yup.string().required('Preform ID is required'),
  depNo: Yup.string().required('Deposition No is required'),
  depositedKg: Yup.number().typeError('Must be a number').required('Required'),
  scrapReason: Yup.string().required('Required'),
  rootCause: Yup.string().required('Root cause details required'),
  personResponsible: Yup.string().required('Required'),
});

const SocDepositionRootCause = () => {
  const initialValues = {
    preformId: '',
    depNo: '',
    depositedKg: '',
    scrapReason: '',
    scrapOwner: '',
    rootCause: '',
    actionTaken: '',
    personResponsible: 'RIZWAN AHMED',
    entryDate: new Date().toISOString().split('T')[0],
    // Reporting fields
    fromDate: new Date().toISOString().split('T')[0],
    toDate: new Date().toISOString().split('T')[0],
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-10 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Deposition Analysis</h1>
            <p className="text-slate-500 font-medium mt-1">Root Cause & Corrective Action Entry</p>
          </div>
          <div className="hidden md:block text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">System Status</span>
            <span className="text-green-500 font-bold flex items-center gap-1 justify-end">
              <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span> Connected
            </span>
          </div>
        </header>

        <Formik
          initialValues={initialValues}
          validationSchema={RootCauseSchema}
          onSubmit={(values) => console.log('Saving Data:', values)}
        >
          {({ values, errors, touched }) => (
            <Form className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT: Data Entry Card (8 Columns) */}
              <div className="lg:col-span-8 bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200 overflow-hidden">
                <div className="bg-slate-900 p-5 px-8">
                  <h2 className="text-white text-xs font-bold uppercase tracking-widest">Entry Details</h2>
                </div>

                <div className="p-8 space-y-6">
                  {/* Primary Identifiers */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Preform ID</label>
                      <Field as="select" name="preformId" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all">
                        <option value="">Select ID</option>
                        <option value="P-1001">P-1001</option>
                      </Field>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Dep No.</label>
                      <Field name="depNo" className="w-full p-3 border border-slate-200 rounded-xl" placeholder="e.g. D-55" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Deposited (Kg)</label>
                      <Field name="depositedKg" className="w-full p-3 border border-slate-200 rounded-xl font-mono text-blue-600" placeholder="0.00" />
                    </div>
                  </div>

                  {/* Scrap Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Scrap Reason</label>
                      <Field name="scrapReason" className="w-full p-3 border border-slate-200 rounded-xl" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Scrap Owner</label>
                      <Field name="scrapOwner" className="w-full p-3 border border-slate-200 rounded-xl" />
                    </div>
                  </div>

                  {/* Large Text Areas */}
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-red-400 uppercase ml-1">Root Cause Analysis</label>
                      <Field as="textarea" name="rootCause" rows="3" className="w-full p-4 border border-slate-200 rounded-2xl focus:border-red-400 outline-none" placeholder="Describe the core technical issue..." />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-green-500 uppercase ml-1">Action Taken</label>
                      <Field as="textarea" name="actionTaken" rows="2" className="w-full p-4 border border-slate-200 rounded-2xl focus:border-green-400 outline-none" placeholder="Steps taken to resolve..." />
                    </div>
                  </div>

                  {/* Administrative Info */}
                  <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-slate-100">
                    <div className="flex gap-6">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 uppercase block">Responsible</label>
                        <Field as="select" name="personResponsible" className="p-2 font-semibold text-slate-700 bg-transparent border-none focus:ring-0">
                          <option value="RIZWAN AHMED">RIZWAN AHMED</option>
                        </Field>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 uppercase block">Entry Date</label>
                        <Field type="date" name="entryDate" className="p-2 font-semibold text-slate-700 bg-transparent border-none focus:ring-0" />
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" className="px-6 py-3 text-slate-400 font-bold uppercase text-xs hover:text-slate-600 transition-colors">Modify</button>
                      <button type="submit" className="px-10 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all uppercase text-xs tracking-widest">
                        Save Entry
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: Reporting & Sidebar (4 Columns) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Reporting Card */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Report Filter</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 block px-1">FROM</span>
                        <Field type="date" name="fromDate" className="w-full p-2 text-xs border rounded-lg" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 block px-1">TO</span>
                        <Field type="date" name="toDate" className="w-full p-2 text-xs border rounded-lg" />
                      </div>
                    </div>
                    <button type="button" className="w-full py-3 bg-slate-800 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-700 transition-colors">
                      Generate Report
                    </button>
                  </div>
                </div>

                {/* Quick History List */}
                <div className="bg-slate-100/50 rounded-3xl p-6 border border-slate-200">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recent Logs</h3>
                    <button className="text-[10px] font-bold text-blue-600">VIEW ALL</button>
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="p-3 bg-white rounded-xl border border-slate-200 flex justify-between items-center hover:shadow-md transition-shadow cursor-pointer">
                        <div>
                          <p className="text-xs font-bold text-slate-700">P-100{item}</p>
                          <p className="text-[10px] text-slate-400">Dep No: D-4{item}</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 bg-amber-100 text-amber-600 rounded-md">Pending</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="button" className="w-full py-4 border-2 border-dashed border-slate-300 rounded-3xl text-slate-400 font-bold text-xs uppercase tracking-widest hover:border-slate-400 hover:text-slate-500 transition-all">
                  Exit Application
                </button>
              </div>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SocDepositionRootCause;