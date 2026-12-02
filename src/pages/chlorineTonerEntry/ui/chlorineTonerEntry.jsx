import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Validation Schema
const TonerSchema = Yup.object().shape({
  tonnerNo: Yup.string().required('Required'),
  tonnerBatchNo: Yup.string().required('Required'),
  tonnerStatus: Yup.string().required('Required'),
  connectPurifier: Yup.string().required('Required'),
  statusDate: Yup.date().required('Required'),
  statusTime: Yup.string().required('Required'),
  doneBy: Yup.string().required('Required'),
  shift: Yup.string().required('Required'),
});

const ChlorineTonerEntry = () => {
  const initialValues = {
    tonnerNo: '',
    tonnerBatchNo: '',
    tonnerStatus: '',
    connectPurifier: '',
    entryBy:'',
    entryDate: new Date().toISOString().split('T')[0],
    remark: '',
    statusDate: new Date().toISOString().split('T')[0],
    statusTime: '12:00',
    doneBy: '',
    shift: '',
    reportFromDate: '',
    reportToDate: '',
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 lg:p-8 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Main Header */}
        <div className="flex items-center justify-between bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Chlorine Tonner Management
          </h1>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            Industrial Portal
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: Entry Form */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
            <div className="bg-slate-800 p-4">
              <h2 className="text-white font-semibold uppercase text-sm tracking-wider">New Status Entry</h2>
            </div>
            
            <Formik
              initialValues={initialValues}
              validationSchema={TonerSchema}
              onSubmit={(values) => console.log('Submitting:', values)}
            >
              {({ values }) => (
                <Form className="p-6 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Basic Details Section */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-blue-600 uppercase">General Info</h3>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Tonner No</label>
                          <Field as="select" name="tonnerNo" className="w-full p-2 rounded border bg-slate-50 border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="">Select No</option>
                            <option value="T-101">T-101</option>
                          </Field>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Batch No</label>
                          <Field name="tonnerBatchNo" className="w-full p-2 rounded border border-slate-300" placeholder="Enter Batch" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Tonner Status</label>
                          <Field as="select" name="tonnerStatus" className="w-full p-2 rounded border border-slate-300">
                            <option value="">Select Status</option>
                            <option value="Online">Online</option>
                            <option value="Standby">Standby</option>
                            <option value="Offline">Offline</option>
                          </Field>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Connect. Purifier</label>
                          <Field as="select" name="connectPurifier" className="w-full p-2 rounded border border-slate-300">
                            <option value="">Select Purifier</option>
                            <option value="P-01">P-01</option>
                          </Field>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100">
                        <label className="block text-sm font-medium mb-1">Remark</label>
                        <Field as="textarea" name="remark" rows="2" className="w-full p-2 rounded border border-slate-300" placeholder="Enter notes here..." />
                      </div>
                    </div>

                    {/* Timeline Section */}
                    <div className="space-y-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <h3 className="text-xs font-bold text-blue-600 uppercase">Stand by / Online / Offline Details</h3>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1 text-slate-500 italic">Effective Date & Time</label>
                        <div className="grid grid-cols-2 gap-2">
                          <Field type="date" name="statusDate" className="p-2 rounded border border-slate-300" />
                          <Field type="time" name="statusTime" className="p-2 rounded border border-slate-300" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-1">Done By</label>
                        <Field as="select" name="doneBy" className="w-full p-2 rounded border border-slate-300 bg-white">
                          <option value="">Select Personnel</option>
                          <option value="Admin">Admin</option>
                        </Field>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-1">Shift</label>
                        <Field as="select" name="shift" className="w-full p-2 rounded border border-slate-300 bg-white">
                          <option value="">Select Shift</option>
                          <option value="A">Shift A</option>
                          <option value="B">Shift B</option>
                          <option value="C">Shift C</option>
                        </Field>
                      </div>
                    </div>
                  </div>

                  {/* Form Actions */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                    <div className="text-sm text-slate-400">
                      Entry By: <span className="font-semibold">{values.entryBy}</span> | Date: {values.entryDate}
                    </div>
                    <div className="space-x-4">
                      <button type="button" className="px-6 py-2 rounded-lg border border-slate-300 font-medium hover:bg-slate-100 transition-colors">EXIT</button>
                      <button type="submit" className="px-8 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95">SUBMIT</button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>

          {/* RIGHT COLUMN: Quick Status Filter (Frame3) */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-blue-600 p-3 text-white text-xs font-bold uppercase tracking-widest text-center">
                Quick Report Filter
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">From Date</label>
                    <input type="date" className="w-full p-2 text-sm rounded border border-slate-200" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">To Date</label>
                    <input type="date" className="w-full p-2 text-sm rounded border border-slate-200" />
                  </div>
                </div>
                <div>
                   <label className="text-[10px] font-bold text-slate-400 uppercase">Filter Status</label>
                   <select className="w-full p-2 text-sm rounded border border-slate-200 bg-slate-50">
                     <option>All Status</option>
                     <option>Online</option>
                   </select>
                </div>
                <button className="w-full py-2 bg-slate-800 text-white rounded font-semibold text-sm hover:bg-slate-700">
                  STATUS REPORT
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Data Grid (Table) */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <h3 className="font-bold text-slate-700 uppercase text-xs tracking-widest">History Log</h3>
             <div className="flex space-x-2">
                <input type="date" className="p-1 text-xs border rounded" />
                <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">EXPORT</button>
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-xs uppercase font-bold">
                  <th className="p-4 border-b">Dates</th>
                  <th className="p-4 border-b">2024-08-20</th>
                  <th className="p-4 border-b">2024-08-21</th>
                  <th className="p-4 border-b">2024-08-22</th>
                  <th className="p-4 border-b">2024-08-23</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold bg-slate-50 text-blue-600">Tonner A</td>
                  <td className="p-4 text-green-600 font-medium">Online</td>
                  <td className="p-4 text-green-600 font-medium">Online</td>
                  <td className="p-4 text-amber-600 font-medium">Standby</td>
                  <td className="p-4 text-slate-400 italic">Offline</td>
                </tr>
                <tr className="border-b hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold bg-slate-50 text-blue-600">Tonner B</td>
                  <td className="p-4 text-amber-600 font-medium">Standby</td>
                  <td className="p-4 text-amber-600 font-medium">Standby</td>
                  <td className="p-4 text-green-600 font-medium">Online</td>
                  <td className="p-4 text-green-600 font-medium">Online</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ChlorineTonerEntry;