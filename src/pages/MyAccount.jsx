import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const MyAccount = () => {
  const navigate = useNavigate();
  const [isGenderModalOpen, setIsGenderModalOpen] = useState(false);
  const [selectedGender, setSelectedGender] = useState('Female');

  const user = {
    name: 'Liana Anna',
    email: 'lianaanna968@gmail.com',
    phone: '083223789875',
  };

  return (
    <div className="min-h-screen bg-white max-w-[430px] mx-auto pb-24 relative overflow-hidden">
      <header className="px-4 py-3 flex items-center border-b border-gray-50">
        <button onClick={() => navigate(-1)} className="p-1"><ChevronLeft className="w-6 h-6 text-blue-900" /></button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">My Account</h1>
      </header>

      <div className="flex flex-col items-center mt-6 mb-10">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-3">
          <UserIcon className="w-10 h-10 text-blue-300" />
        </div>
        <button className="text-xs font-bold text-blue-900">Change Photo</button>
      </div>

      <div className="px-6 flex flex-col gap-6">
        <div className="flex justify-between items-center" onClick={() => navigate('/profile/edit/name')}>
          <span className="text-sm font-medium">Name</span>
          <div className="flex items-center text-gray-500"><span className="text-sm mr-2">{user.name}</span><ChevronRight className="w-4 h-4" /></div>
        </div>
        <div className="flex justify-between items-center" onClick={() => navigate('/profile/edit/email')}>
          <span className="text-sm font-medium">E-mail</span>
          <div className="flex items-center text-gray-500"><span className="text-sm mr-2">{user.email}</span><ChevronRight className="w-4 h-4" /></div>
        </div>
        <div className="flex justify-between items-center" onClick={() => navigate('/profile/edit/phone')}>
          <span className="text-sm font-medium">Handphone</span>
          <div className="flex items-center text-gray-500"><span className="text-sm mr-2">{user.phone}</span><ChevronRight className="w-4 h-4" /></div>
        </div>
        {/* Trigger Modal Gender */}
        <div className="flex justify-between items-center" onClick={() => setIsGenderModalOpen(true)}>
          <span className="text-sm font-medium">Gender</span>
          <div className="flex items-center text-gray-500"><span className="text-sm mr-2">{selectedGender}</span><ChevronRight className="w-4 h-4" /></div>
        </div>
      </div>

      {/* MODAL GENDER (Bottom Sheet) */}
      {isGenderModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-end justify-center">
          {/* Backdrop gelap */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsGenderModalOpen(false)} />
          
          {/* Isi Modal */}
          <div className="relative bg-white w-full max-w-[430px] rounded-t-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Gender</h3>
              <button onClick={() => setIsGenderModalOpen(false)} className="text-gray-400 text-sm font-medium">Cancel</button>
            </div>

            <div className="space-y-3">
              {['Male', 'Female'].map((g) => (
                <button 
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`w-full py-3 px-4 border rounded-lg text-left text-sm transition-all ${
                    selectedGender === g ? 'border-blue-900 bg-blue-900 text-white' : 'border-gray-200 text-gray-700'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setIsGenderModalOpen(false)}
              className="w-full bg-blue-900 text-white font-semibold py-3 rounded-lg mt-6 shadow-md"
            >
              Save
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default MyAccount;