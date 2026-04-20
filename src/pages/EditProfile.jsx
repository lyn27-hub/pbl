import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const EditProfile = () => {
  const navigate = useNavigate();
  // Mengambil parameter dari URL (misal: 'name', 'email', 'phone')
  const { field } = useParams();

  // Menentukan konfigurasi tampilan berdasarkan 'field' yang sedang diedit
  const config = {
    name: { title: 'Change Name', label: 'Name', type: 'text', current: 'Liana Anna' },
    email: { title: 'Change E-mail', label: 'Registered E-mail', newLabel: 'New E-mail', type: 'email', current: 'lianaanna968@gmail.com' },
    phone: { title: 'Change Handphone', label: 'Registered Handphone', newLabel: 'New Handphone', type: 'tel', current: '083223789875' }
  };

  const currentConfig = config[field] || config.name;
  const [value, setValue] = useState(currentConfig.current);
  const [newValue, setNewValue] = useState('');

  const handleSave = () => {
    // Jika yang diubah email atau phone, arahkan ke halaman PIN dulu
    if (field === 'email' || field === 'phone') {
      navigate(`/profile/pin/${field}`);
    } else {
      // Jika ubah nama, anggap langsung sukses dan kembali
      console.log(`Menyimpan ${field}:`, value);
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-[430px] mx-auto pb-6 relative">
      
      {/* HEADER */}
      <header className="bg-white px-4 py-3 flex items-center border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-blue-900" />
        </button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">{currentConfig.title}</h1>
      </header>

      {/* FORM AREA */}
      <div className="p-4 space-y-4">
        
        {/* Input untuk Current/Registered Value */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-gray-500 font-medium">{currentConfig.label}</label>
          <input 
            type={currentConfig.type}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={field === 'email' || field === 'phone'} // Sesuai desain, email/phone saat ini sepertinya read-only
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-blue-500 bg-white disabled:bg-gray-100 disabled:text-gray-500"
          />
        </div>

        {/* Input untuk New Value (Hanya muncul untuk Email dan Phone) */}
        {(field === 'email' || field === 'phone') && (
          <div className="flex flex-col gap-1.5 mt-2">
            <label className="text-xs text-gray-500 font-medium">{currentConfig.newLabel}</label>
            <input 
              type={currentConfig.type}
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder={`Enter your new ${field}`}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-blue-500 bg-white"
            />
          </div>
        )}

        {/* TOMBOL SAVE */}
        <button 
          onClick={handleSave}
          className="w-full bg-blue-900 text-white font-semibold py-3 rounded-lg mt-6 active:scale-[0.98] transition-transform"
        >
          Save
        </button>

      </div>
    </div>
  );
};

export default EditProfile;