import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const AcidChargingEntry = () => {
  const initialValues = {
    // Charging Section
    chargingDate: new Date().toISOString().split('T')[0],
    chargingTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    chargingNo: '',
    machineNo: '',
    shift: '',
    acidCharged: '',
    materialNo: '',
    acidConcentration: '',
    acidVolume: '',
    waterVolume: '',
    mixtureConcentration: '',
    weightKg: '',
    shiftIncharge: '',
    // Reporting Section
    reportFrom: new Date().toISOString().split('T')[0],
    reportTo: new Date().toISOString().split('T')[0],
    // Silica Section
    materialCode: '',
    batch: '',
    order: '000001111968',
    disconnectionTime: '',
    qty: '',
    disconnectionType: 'PURGING', // PURGING or PRESSURISATION
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <Formik
          initialValues={initialValues}
          onSubmit={(values) => console.log('Final Data:', values)}
        >
          {({ values, setFieldValue }) => (
            <Form className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* LEFT: ACID CHARGING MODULE (8 Columns) */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="bg-slate-900 p-4 flex justify-between items-center">
                    <h2 className="text-white font-bold tracking-wider uppercase text-sm">Acid Charging Entry</h2>
                    <div className="flex gap-4">
                       <Field type="date" name="chargingDate" className="bg-slate-800 text-white text-xs border-none rounded p-1" />
                       <Field type="time" name="chargingTime" className="bg-slate-800 text-white text-xs border-none rounded p-1" />
                    </div>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                    {/* Identification */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Charging No / Machine No</label>
                        <div className="flex gap-2">
                          <Field name="chargingNo" className="w-1/2 p-2 border rounded-lg" placeholder="No" />
                          <Field as="select" name="machineNo" className="w-1/2 p-2 border rounded-lg bg-slate-50">
                            <option value="">Select Machine</option>
                            <option value="M-01">M-01</option>
                          </Field>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Shift / Acid Type</label>
                        <div className="flex gap-2">
                          <Field as="select" name="shift" className="w-1/3 p-2 border rounded-lg">
                            <option value="">Shift</option>
                            <option value="A">A</option>
                          </Field>
                          <Field as="select" name="acidCharged" className="w-2/3 p-2 border rounded-lg">
                            <option value="">Select Acid</option>
                            <option value="H2SO4">H2SO4</option>
                          </Field>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Material No</label>
                        <Field name="materialNo" className="w-full p-2 border rounded-lg" />
                      </div>
                    </div>

                    {/* Technical Specs */}
                    <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div>
                        <label className="block text-[10px] font-bold text-blue-600 uppercase mb-1">Concentration of Acid (%)</label>
                        <Field name="acidConcentration" className="w-full p-2 border-2 border-blue-100 rounded-lg focus:border-blue-500 outline-none" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Acid Vol (L)</label>
                          <Field name="acidVolume" className="w-full p-2 border rounded-lg" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Water Vol (L)</label>
                          <Field name="waterVolume" className="w-full p-2 border rounded-lg" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mixture Concentration (%)</label>
                        <Field name="mixtureConcentration" className="w-full p-2 border rounded-lg bg-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-wrap items-end gap-6">
                    <div className="flex-1 min-w-[150px]">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Weight (Kg)</label>
                      <Field name="weightKg" className="w-full p-3 text-lg font-bold border rounded-xl text-center shadow-inner" />
                    </div>
                    <div className="flex-1 min-w-[200px]">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Shift Incharge</label>
                      <Field as="select" name="shiftIncharge" className="w-full p-3 border rounded-xl bg-white">
                        <option value="">Select Incharge</option>
                        <option value="Admin">Admin</option>
                      </Field>
                    </div>
                    <div className="flex gap-2">
                       <button type="button" className="px-6 py-3 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 transition-all">CALCULATION</button>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end gap-4">
                   <button type="button" className="px-8 py-3 text-slate-500 font-bold hover:text-slate-800 transition-colors">EXIT</button>
                   <button type="submit" className="px-12 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all">SUBMIT ALL DATA</button>
                </div>
              </div>

              {/* RIGHT: SUB-MODULES (4 Columns) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Silica Tank Disconnection Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="bg-blue-600 p-4">
                    <h2 className="text-white font-bold tracking-wider uppercase text-xs">Silica Tank Disconnection</h2>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="space-y-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                       <label className="flex items-center space-x-3 cursor-pointer">
                         <Field type="radio" name="disconnectionType" value="PURGING" className="w-4 h-4 accent-blue-600" />
                         <span className="text-[10px] font-bold text-blue-800 uppercase">Pigtail Purging</span>
                       </label>
                       <label className="flex items-center space-x-3 cursor-pointer">
                         <Field type="radio" name="disconnectionType" value="PRESSURISATION" className="w-4 h-4 accent-blue-600" />
                         <span className="text-[10px] font-bold text-blue-800 uppercase">Tanker Pressurisation</span>
                       </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Material Code</label>
                        <Field as="select" name="materialCode" className="w-full p-2 border rounded-lg text-xs">
                          <option value="">Select</option>
                        </Field>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Batch</label>
                        <Field as="select" name="batch" className="w-full p-2 border rounded-lg text-xs">
                          <option value="">Select</option>
                        </Field>
                      </div>
                    </div>

                    <div>
                       <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Order No</label>
                       <Field name="order" className="w-full p-2 border rounded-lg text-xs bg-slate-50" readOnly />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Time (Min)</label>
                        <Field name="disconnectionTime" className="w-full p-2 border rounded-lg text-xs" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Qty</label>
                        <Field name="qty" className="w-full p-2 border rounded-lg text-xs" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Report Card */}
                <div className="bg-slate-800 rounded-2xl shadow-sm p-5 space-y-4">
                   <h3 className="text-white text-[10px] font-bold uppercase tracking-[2px]">Quick Report Generation</h3>
                   <div className="space-y-3">
                     <div className="grid grid-cols-2 gap-3">
                       <div className="space-y-1">
                         <span className="text-[9px] text-slate-400 font-bold uppercase">From</span>
                         <Field type="date" name="reportFrom" className="w-full p-2 bg-slate-700 text-white text-xs border-none rounded-lg" />
                       </div>
                       <div className="space-y-1">
                         <span className="text-[9px] text-slate-400 font-bold uppercase">To</span>
                         <Field type="date" name="reportTo" className="w-full p-2 bg-slate-700 text-white text-xs border-none rounded-lg" />
                       </div>
                     </div>
                     <button type="button" className="w-full py-2 bg-white text-slate-900 font-bold rounded-lg text-xs hover:bg-blue-50 transition-colors uppercase">Generate Report</button>
                   </div>
                </div>

              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AcidChargingEntry;