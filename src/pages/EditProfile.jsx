import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const EditProfile = () => {
  const navigate = useNavigate();
  const { field } = useParams();

  const config = {
    name: { title: 'Change Name', label: 'Name', type: 'text', current: 'Liana Anna' },
    email: { title: 'Change E-mail', label: 'Registered E-mail', newLabel: 'New E-mail', type: 'email', current: 'lianaanna968@gmail.com' },
    phone: { title: 'Change Handphone', label: 'Registered Handphone', newLabel: 'New Handphone', type: 'tel', current: '083223789875' }
  };

  const currentConfig = config[field] || config.name;
  const [value, setValue] = useState(currentConfig.current);
  const [newValue, setNewValue] = useState('');

  const handleSave = () => {
    if (field === 'email' || field === 'phone') {
      navigate(`/profile/pin/${field}`);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full flex flex-col md:items-center md:justify-center md:py-10">
      <div className="w-full max-w-lg bg-white md:rounded-2xl md:shadow-lg overflow-hidden border-t md:border border-gray-100 min-h-screen md:min-h-0 flex flex-col">
        
        {/* HEADER */}
        <header className="px-4 py-4 flex items-center border-b border-gray-100 bg-white">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <ChevronLeft className="w-6 h-6 text-blue-900" />
          </button>
          <h1 className="ml-2 text-lg font-semibold text-gray-900">{currentConfig.title}</h1>
        </header>

        {/* FORM AREA */}
        <div className="p-5 md:p-8 space-y-5 flex-1 bg-white">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs md:text-sm text-gray-500 font-medium">{currentConfig.label}</label>
            <input 
              type={currentConfig.type}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={field === 'email' || field === 'phone'} 
              className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500 bg-white disabled:bg-gray-100 disabled:text-gray-500"
            />
          </div>

          {(field === 'email' || field === 'phone') && (
            <div className="flex flex-col gap-1.5 mt-2">
              <label className="text-xs md:text-sm text-gray-500 font-medium">{currentConfig.newLabel}</label>
              <input 
                type={currentConfig.type}
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder={`Enter your new ${field}`}
                className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-500 bg-white"
              />
            </div>
          )}
        </div>

        {/* TOMBOL SAVE */}
        <div className="p-4 md:p-5 bg-white border-t border-gray-100 mt-auto">
          <button onClick={handleSave} className="w-full bg-blue-900 text-white py-3.5 md:py-4 rounded-xl font-bold text-sm md:text-base active:scale-[0.98] transition-all shadow-md hover:bg-blue-800">
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditProfile;