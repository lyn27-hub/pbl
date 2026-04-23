import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EditAddress = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 w-full flex flex-col md:items-center md:justify-center md:py-10">
      <div className="w-full max-w-lg bg-white md:rounded-2xl md:shadow-lg overflow-hidden border-t md:border border-gray-100 min-h-screen md:min-h-0 flex flex-col">
        
        {/* HEADER */}
        <header className="px-4 py-4 flex items-center border-b border-gray-100 bg-white">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <ChevronLeft className="w-6 h-6 text-blue-900" />
          </button>
          <h1 className="ml-2 text-lg font-semibold text-gray-900">Edit Address</h1>
        </header>

        {/* FORM */}
        <div className="px-5 py-6 space-y-4 flex-1 bg-white">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] md:text-xs text-gray-500 font-medium">Address</label>
            <input type="text" defaultValue="JL. Solo Raya" className="w-full border border-gray-300 rounded-lg p-2.5 md:p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] md:text-xs text-gray-500 font-medium">Country</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 md:p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] md:text-xs text-gray-500 font-medium">City</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 md:p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] md:text-xs text-gray-500 font-medium">Postal Code</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 md:p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] md:text-xs text-gray-500 font-medium">Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 md:p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] md:text-xs text-gray-500 font-medium">Phone</label>
            <input type="tel" className="w-full border border-gray-300 rounded-lg p-2.5 md:p-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500" />
          </div>
        </div>

        {/* SAVE BUTTON */}
        <div className="p-4 md:p-5 bg-white border-t border-gray-100 mt-auto">
          <button onClick={() => navigate(-1)} className="w-full bg-[#1e3a8a] text-white py-3.5 md:py-4 rounded-xl font-bold text-sm md:text-base active:scale-[0.98] transition-all shadow-md hover:bg-blue-800">
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditAddress;