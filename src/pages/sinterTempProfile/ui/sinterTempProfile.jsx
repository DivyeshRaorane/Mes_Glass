import React from 'react';
import { Formik, Form, Field, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Validation Schema
const SinteringSchema = Yup.object().shape({
  sinterNo: Yup.string().required('Required'),
  tubeLife: Yup.number().required('Required'),
  sinFurTemp: Yup.number().required('Required'),
  tubeSize: Yup.string().required('Required'),
  speed: Yup.number().required('Required'),
  shift: Yup.string().required('Required'),
});

const SinteringTempEntry = () => {
  // Generate initial rows for the temperature grid (0 to 1400 in steps of 50)
  const initialTempRows = Array.from({ length: 29 }, (_, i) => ({
    distance: i * 50,
    temp: '',
  }));

  const initialValues = {
    date: new Date().toISOString().split('T')[0],
    report: false,
    sinterNo: '',
    tubeLife: '',
    sinFurTemp: '',
    tubeSize: '',
    speed: '',
    waitTime: '',
    heatLossRemark: '',
    otherLossRemark: '',
    shift: '',
    operator: '',
    startDate: new Date().toISOString().split('T')[0],
    startTime: '00:00',
    endDate: new Date().toISOString().split('T')[0],
    endTime: '00:00',
    maxTemp: '',
    tempReadings: initialTempRows,
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <Formik
          initialValues={initialValues}
          validationSchema={SinteringSchema}
          onSubmit={(values) => console.log('Sintering Data:', values)}
        >
          {({ values, setFieldValue }) => (
            <Form className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* LEFT: Parameters Column (Occupies 5 columns) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Process Parameters</h2>
                    <div className="flex items-center space-x-2">
                      <Field type="checkbox" name="report" className="w-4 h-4 accent-blue-600" />
                      <span className="text-xs font-bold text-slate-500">REPORT</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Entry Date</label>
                        <Field type="date" name="date" className="w-full p-2 border rounded-lg bg-slate-50 border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Sinter No.</label>
                        <Field as="select" name="sinterNo" className="w-full p-2 border rounded-lg border-slate-300">
                          <option value="">Select Sinter</option>
                          <option value="S-01">S-01</option>
                        </Field>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tube Life</label>
                        <Field name="tubeLife" className="w-full p-2 border rounded-lg border-slate-300" placeholder="hrs" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Sin Fur Temp</label>
                        <Field name="sinFurTemp" className="w-full p-2 border rounded-lg border-slate-300" placeholder="°C" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t pt-4 border-slate-100">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tube Size</label>
                        <Field as="select" name="tubeSize" className="w-full p-2 border rounded-lg border-slate-300">
                          <option value="">Select Size</option>
                          <option value="Large">Large</option>
                        </Field>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Speed</label>
                        <Field name="speed" className="w-full p-2 border rounded-lg border-slate-300" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Wait Time</label>
                        <Field name="waitTime" className="w-full p-2 border rounded-lg border-slate-300" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Shift</label>
                        <Field as="select" name="shift" className="w-full p-2 border rounded-lg border-slate-300">
                          <option value="">Select Shift</option>
                          <option value="A">A</option>
                        </Field>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Field name="heatLossRemark" className="w-full p-2 border rounded-lg border-slate-300 text-sm" placeholder="Heat Loss Remark" />
                      <Field name="otherLossRemark" className="w-full p-2 border rounded-lg border-slate-300 text-sm" placeholder="Other Loss Remark" />
                    </div>

                    <div className="bg-slate-900 p-4 rounded-xl space-y-3 mt-4">
                      <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Time Tracking</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <Field type="date" name="startDate" className="p-1.5 rounded bg-slate-800 text-white border-none text-xs" />
                        <Field type="time" name="startTime" className="p-1.5 rounded bg-slate-800 text-white border-none text-xs" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Field type="date" name="endDate" className="p-1.5 rounded bg-slate-800 text-white border-none text-xs" />
                        <Field type="time" name="endTime" className="p-1.5 rounded bg-slate-800 text-white border-none text-xs" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase px-2">Max Temperature Reached</label>
                   <Field name="maxTemp" className="w-full p-3 bg-white border-2 border-blue-500 rounded-xl text-center font-bold text-blue-600 text-xl" readOnly />
                </div>
              </div>

              {/* RIGHT: Temperature Table (Occupies 7 columns) */}
              <div className="lg:col-span-7 flex flex-col h-[750px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="font-bold text-slate-700 text-sm uppercase">Distance vs Temperature (°C)</h3>
                  <span className="text-[10px] text-slate-400">Operator: {values.operator}</span>
                </div>
                
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300">
                  <table className="w-full text-left">
                    <thead className="sticky top-0 bg-white shadow-sm z-10">
                      <tr className="text-[10px] font-bold text-slate-400 uppercase border-b">
                        <th className="p-3 pl-6">Distance</th>
                        <th className="p-3">Temp (deg Centi)</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <FieldArray name="tempReadings">
                      {() => (
                        <tbody>
                          {values.tempReadings.map((row, index) => (
                            <tr key={index} className="border-b border-slate-50 hover:bg-blue-50/50 transition-colors">
                              <td className="p-3 pl-6 font-semibold text-slate-600 text-sm">{row.distance}</td>
                              <td className="p-3">
                                <Field 
                                  name={`tempReadings.${index}.temp`} 
                                  className="w-full max-w-[120px] p-1.5 border border-slate-200 rounded focus:border-blue-400 outline-none text-sm text-center" 
                                  placeholder="0"
                                />
                              </td>
                              <td className="p-3">
                                {values.tempReadings[index].temp > 1000 ? 
                                  <span className="h-2 w-2 rounded-full bg-red-500 inline-block"></span> : 
                                  <span className="h-2 w-2 rounded-full bg-slate-200 inline-block"></span>
                                }
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      )}
                    </FieldArray>
                  </table>
                </div>

                {/* Bottom Action Bar */}
                <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end space-x-4">
                  <button type="button" className="px-6 py-2 font-bold text-slate-500 hover:text-slate-700">EXIT</button>
                  <button 
                    type="button" 
                    className="px-6 py-2 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 shadow-lg shadow-amber-100 transition-all active:scale-95"
                    onClick={() => {
                        const temps = values.tempReadings.map(r => Number(r.temp) || 0);
                        setFieldValue('maxTemp', Math.max(...temps));
                    }}
                  >
                    CALCULATE
                  </button>
                  <button type="submit" className="px-10 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95">
                    SUBMIT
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

export default SinteringTempEntry;