import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';

const PreformAllocation = () => {
  // 1. Dynamic State to fix the "Static Data" issue
  const [allocationList, setAllocationList] = useState([
    { mc: 'L-101', id: 'EE407CH5', time: '08:08:14 14:20' },
    { mc: 'L-102', id: 'PE617BG5', time: '25:07:14 12:45' },
    { mc: 'L-103', id: 'EE715BC5', time: '25:07:14 12:10' },
  ]);

  // Handle adding new allocation
  const handleAllocate = (values) => {
    const newEntry = {
      mc: values.sinterMcNo,
      id: values.allocatePreid,
      time: new Date().toLocaleString()
    };
    setAllocationList([...allocationList, newEntry]);
  };

  // Handle removing allocation
  const handleDeallocate = (values) => {
    setAllocationList(allocationList.filter(item => item.id !== values.deallocatePreid));
  };

  const InputField = ({ label, name, as = "select", options, color = "bg-slate-50" }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
      {as === "select" ? (
        <Field as={as} name={name} required className="bg-white border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-400 outline-none">
          <option value="">Select...</option>
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </Field>
      ) : (
        <Field name={name} required className={`w-full ${color} border border-slate-200 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-blue-400 outline-none`} />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f1f5f9] font-sans text-slate-900 pb-12">
      <header className="w-[80%] mx-auto py-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800">PROD<span className="text-blue-600">CORE</span></h1>
          <p className="text-sm text-slate-500 font-medium">Sintering Allocation Control Center</p>
        </div>
        <button className="bg-white border-2 border-rose-100 text-rose-500 hover:bg-rose-500 hover:text-white px-6 py-2 rounded-2xl font-bold transition-all">Exit System</button>
      </header>

      <main className="w-[80%] mx-auto grid grid-cols-12 gap-6 items-start">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Allocation Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold mb-6 border-l-4 border-blue-500 pl-3">Sinter Allocation</h2>
            <Formik initialValues={{ sinterMcNo: '', allocatePreid: '' }} onSubmit={handleAllocate}>
              <Form className="space-y-4">
                <InputField label="Sinter Mc No" name="sinterMcNo" options={['L-104', 'L-105', 'L-106']} />
                <InputField label="PreID" name="allocatePreid" options={['EE999ZZZ', 'PE111AAA', 'EE222BBB']} />
                <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-700 transition-all">Allocate Id</button>
              </Form>
            </Formik>
          </div>

          {/* Deallocate Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold mb-6 border-l-4 border-rose-500 pl-3">Deallocate Unit</h2>
            <Formik initialValues={{ deallocatePreid: '' }} onSubmit={handleDeallocate}>
              <Form className="space-y-4">
                <InputField label="Select PreID to Remove" name="deallocatePreid" options={allocationList.map(i => i.id)} />
                <button type="submit" className="w-full bg-rose-50 text-rose-600 border border-rose-100 py-3 rounded-xl font-bold hover:bg-rose-100 transition-all">Deallocate</button>
              </Form>
            </Formik>
          </div>
        </div>
        
        {/* Results Table */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-700">Live Allocation Status</h3>
            <span className="text-[10px] font-black bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full">{allocationList.length} Active</span>
          </div>
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 sticky top-0 z-10">
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">
                <th className="p-4">MC No</th>
                <th className="p-4">PreID</th>
                <th className="p-4">Allocated Time</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {allocationList.map((row, i) => (
                <tr key={i} className={`hover:bg-slate-50 ${i % 2 === 0 ? 'bg-cyan-50/30' : ''}`}>
                  <td className="p-4 font-mono font-bold text-blue-600">{row.mc}</td>
                  <td className="p-4 font-medium text-slate-700">{row.id}</td>
                  <td className="p-4 text-xs text-slate-400">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default PreformAllocation;