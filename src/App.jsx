import React from "react";
import "./index.css";

export default function App() {
  return (
    <div className="bg-slate-100 min-h-screen p-6">

      <nav className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto mb-6 border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Student Attendance Dashboard
        </h1>
        <p className="text-slate-700 mb-1">Name: Ashutosh Malviya</p>
        <p className="text-slate-700 mb-1">Register Number: 2500030296</p>
        <p className="text-slate-700">Department: CSE</p>
      </nav>

      <div className="max-w-3xl mx-auto space-y-4">

        <div className="bg-green-100 border-l-4 border-green-500 shadow-md p-5 rounded-xl">
          <h2 className="font-semibold text-lg text-slate-800">Mathematics for AI</h2>
          <p className="text-slate-700">Attendance: 88%</p>
        </div>

        <div className="bg-green-100 border-l-4 border-green-500 shadow-md p-5 rounded-xl">
          <h2 className="font-semibold text-lg text-slate-800">Language Skills</h2>
          <p className="text-slate-700">Attendance: 94%</p>
        </div>

        <div className="bg-yellow-100 border-l-4 border-yellow-500 shadow-md p-5 rounded-xl">
          <h2 className="font-semibold text-lg text-slate-800">DSA</h2>
          <p className="text-slate-700">Attendance: 74%</p>
        </div>

        <div className="bg-yellow-100 border-l-4 border-yellow-500 shadow-md p-5 rounded-xl">
          <h2 className="font-semibold text-lg text-slate-800">DDCA</h2>
          <p className="text-slate-700">Attendance: 68%</p>
        </div>

        <div className="bg-red-100 border-l-4 border-red-500 shadow-md p-5 rounded-xl">
          <h2 className="font-semibold text-lg text-slate-800">FEDFUI</h2>
          <p className="text-slate-700">Attendance: 55%</p>
        </div>

      </div>
    </div>
  );
}