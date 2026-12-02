import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

// 1. Centralized Validation: All fields are required
const validationSchema = Yup.object().shape({
  preformId: Yup.string().required('Preform ID is required'),
  soakingTower: Yup.string().required('Tower selection required'),
  startDate: Yup.string().required('Required'),
  startTime: Yup.string().required('Required'),
  soakingTime: Yup.number().required('Time required').positive(),
  operatorId: Yup.string().required('Required'),
  // Time Loss Fields
  timeLoss: Yup.object({
    actual: Yup.number().required('Required'),
    preformCO: Yup.number().required('Required'),
    prod: Yup.number().required('Required'),
    maint: Yup.number().required('Required'),
    process: Yup.number().required('Required'),
    utility: Yup.number().required('Required'),
    intBreak: Yup.number().required('Required'),
  })
});

const SOCSoaking = () => {
  const initialValues = {
    preformId: '', soakingTower: '', startDate: '2024-03-29', endDate: '2024-03-29',
    startTime: '09:19:17', endTime: '09:19:17', soakingTime: '', depCsa: '',
    operatorId: '', status: 'OK', physicalRemarks: '', remarks: '',
    soakTemp: '', depNo: '', sintNo: '',
    checkboxes: { bubbles: false, business: false, sample: false },
    timeLoss: { actual: '', preformCO: 0, prod: 0, maint: 0, process: 0, utility: 0, intBreak: 0, total: 0 }
  };

  return (
    <div className="bg-slate-200 min-h-screen p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-300">
        
        {/* Header Bar */}
        <div className="bg-slate-800 p-4 flex justify-between items-center">
          <h2 className="text-white font-bold tracking-widest uppercase">Soaking Tower Entry System</h2>
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-3 py-1 rounded text-[10px] hover:bg-blue-500">LOCK BARCODE</button>
            <button className="bg-red-600 text-white px-3 py-1 rounded text-[10px] hover:bg-red-500">UNLOCK BARCODE</button>
          </div>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => alert(JSON.stringify(values, null, 2))}
        >
          {({ errors, touched, values }) => (
            <Form className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* LEFT COLUMN: Main Process Data */}
              <div className="space-y-3">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-2">
                  <FormRow label="Preform ID" name="preformId" component="select" color="blue" />
                  <FormRow label="Soaking Tower" name="soakingTower" component="select" color="blue" />
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <FormRow label="Start Date" name="startDate" type="date" vertical />
                    <FormRow label="End Date" name="endDate" type="date" vertical />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormRow label="Start Time" name="startTime" type="time" vertical />
                    <FormRow label="End Time" name="endTime" type="time" vertical />
                  </div>

                  <FormRow label="Soaking Time (Hr)" name="soakingTime" color="blue" />
                  <FormRow label="Operator ID" name="operatorId" component="select" color="blue" />
                </div>

                <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-2">
                  <FormRow label="Physical Remarks" name="physicalRemarks" component="select" />
                  <FormRow label="General Remarks" name="remarks" />
                  <FormRow label="Soak Temperature" name="soakTemp" />
                  
                  <div className="flex flex-col gap-2 pt-2">
                    <label className="flex items-center gap-3 text-sm text-slate-700">
                      <Field type="checkbox" name="checkboxes.bubbles" className="w-4 h-4" />
                      Bubbles at bottom join
                    </label>
                    <label className="flex items-center gap-3 text-sm font-bold text-slate-900">
                      <Field type="checkbox" name="checkboxes.sample" className="w-4 h-4" />
                      Sample For Reliability
                    </label>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Time Loss Metrics (Blue Theme) */}
              <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                <h3 className="text-blue-800 font-black text-center border-b-2 border-blue-100 pb-2 mb-4 tracking-tighter uppercase">
                  Soak Time Loss Analysis
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-white p-3 rounded shadow-sm">
                    <label className="font-bold text-blue-900">ACTUAL TIME LOSS</label>
                    <Field name="timeLoss.actual" className="border-2 border-blue-400 w-24 h-10 text-center font-bold text-lg rounded" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <TimeLossInput label="Preform C/O" name="timeLoss.preformCO" />
                    <TimeLossInput label="Utility" name="timeLoss.utility" />
                    <TimeLossInput label="Production" name="timeLoss.prod" />
                    <TimeLossInput label="Int. Break" name="timeLoss.intBreak" />
                    <TimeLossInput label="Maintenance" name="timeLoss.maint" />
                    <div className="bg-blue-600 rounded p-2 text-white flex justify-between items-center">
                      <span className="font-bold">TOTAL</span>
                      <span className="text-xl font-black">0</span>
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <p className="text-[10px] font-bold text-blue-800 uppercase italic">Time Loss Reasons</p>
                    <Field as="textarea" name="timeLossReason" className="w-full border-2 border-blue-100 rounded p-2 h-20 outline-none focus:border-blue-500 transition-colors" placeholder="Describe delays here..." />
                  </div>
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="lg:col-span-2 flex justify-end gap-4 border-t pt-6 mt-4">
                <button type="button" className="px-10 py-3 rounded-lg font-bold text-slate-500 hover:bg-slate-100 transition">
                  EXIT
                </button>
                <button type="submit" className="px-16 py-3 rounded-lg font-bold bg-emerald-600 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-all">
                  SUBMIT DATA
                </button>
              </div>

              {/* Error Summary */}
              {Object.keys(errors).length > 0 && (
                <div className="lg:col-span-2 bg-red-50 border border-red-200 p-3 rounded text-red-600 text-center font-bold animate-pulse">
                  ⚠ {Object.keys(errors).length} Mandatory fields are missing or invalid!
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// Reusable Components to keep UI consistent
const FormRow = ({ label, name, vertical = false, color, ...props }) => (
  <div className={`flex ${vertical ? 'flex-col' : 'justify-between items-center'} gap-1`}>
    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">{label}</label>
    <Field 
      name={name} 
      className={`border rounded px-2 h-8 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all ${vertical ? 'w-full' : 'w-48'} ${color === 'blue' ? 'border-blue-200 bg-blue-50/30' : 'border-slate-300'}`} 
      {...props} 
    />
  </div>
);

const TimeLossInput = ({ label, name }) => (
  <div className="flex justify-between items-center bg-blue-100/50 p-2 rounded border border-blue-200">
    <label className="text-[10px] font-black text-blue-700">{label}</label>
    <Field name={name} className="w-12 h-7 border border-blue-300 rounded text-center font-bold" />
  </div>
);

export default SOCSoaking;