import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Navbar from '../components/Navbar';

const MyAccount = () => {
  const navigate = useNavigate();
  const [isGenderModalOpen, setIsGenderModalOpen] = useState(false);
  const [selectedGender, setSelectedGender] = useState('Female');
  const user = { name: 'Liana Anna', email: 'lianaanna968@gmail.com', phone: '083223789875' };

  return (
    <div className="min-h-screen bg-gray-50 w-full pb-24 relative overflow-hidden">
      <div className="hidden md:block"><Navbar /></div>
      <header className="md:hidden px-4 py-3 flex items-center border-b bg-white">
        <button onClick={() => navigate(-1)} className="p-1"><ChevronLeft className="w-6 h-6 text-blue-900" /></button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">My Account</h1>
      </header>

      <main className="max-w-2xl mx-auto md:mt-10 bg-white md:rounded-2xl md:shadow-sm md:border p-6 md:p-10">
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4"><UserIcon className="w-12 h-12 text-blue-300" /></div>
          <button className="text-sm font-bold text-blue-900 hover:underline">Change Photo</button>
        </div>

        <div className="flex flex-col gap-6">
          {['name', 'email', 'phone'].map((field) => (
            <div key={field} className="flex justify-between items-center cursor-pointer hover:bg-gray-50 p-3 rounded-lg -mx-3 transition" onClick={() => navigate(`/profile/edit/${field}`)}>
              <span className="text-sm md:text-base font-medium capitalize">{field}</span>
              <div className="flex items-center text-gray-500"><span className="text-sm mr-2">{user[field]}</span><ChevronRight className="w-4 h-4" /></div>
            </div>
          ))}
          <div className="flex justify-between items-center cursor-pointer hover:bg-gray-50 p-3 rounded-lg -mx-3 transition" onClick={() => setIsGenderModalOpen(true)}>
            <span className="text-sm md:text-base font-medium">Gender</span>
            <div className="flex items-center text-gray-500"><span className="text-sm mr-2">{selectedGender}</span><ChevronRight className="w-4 h-4" /></div>
          </div>
        </div>
      </main>

      {/* MODAL GENDER KEKAL SAMA SEPERTI ASAL */}
      {isGenderModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-end md:items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsGenderModalOpen(false)} />
          <div className="relative bg-white w-full max-w-md md:rounded-2xl rounded-t-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-6"><h3 className="text-lg font-bold">Gender</h3><button onClick={() => setIsGenderModalOpen(false)} className="text-gray-400">Cancel</button></div>
            <div className="space-y-3">
              {['Male', 'Female'].map((g) => (
                <button key={g} onClick={() => setSelectedGender(g)} className={`w-full py-3 px-4 border rounded-lg text-left transition-all ${selectedGender === g ? 'border-blue-900 bg-blue-900 text-white' : ''}`}>{g}</button>
              ))}
            </div>
            <button onClick={() => setIsGenderModalOpen(false)} className="w-full bg-blue-900 text-white py-3 rounded-lg mt-6">Save</button>
          </div>
        </div>
      )}
      <BottomNav />
    </div>
  );
};
export default MyAccount;