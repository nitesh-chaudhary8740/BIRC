// File-path: src/pages/common/Login.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, RotateCcw, Volume2 } from 'lucide-react';
import Footer from '../../components/common/Footer';
import Header from '../../components/common/Header';
const Login = () => {
const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '', role: 'user' });

  // Auto-redirect if user is already logged in
  useEffect(() => {
    const userString = localStorage.getItem('user');
    if (userString) {
      const user = JSON.parse(userString);
      navigate(user.role === 'admin' ? '/admin' : '/user', { replace: true });
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (formData.username && formData.password) {
      localStorage.setItem('user', JSON.stringify(formData));
      // Use replace: true so the login page isn't in the browser history
      navigate(formData.role === 'admin' ? '/admin' : '/user', { replace: true });
    }
  };
  return (
    <>
    <Header/>

    <div className="min-h-screen bg-slate-50 flex flex-col items-center pt-10 px-4 font-sans">
      <div className="w-full max-w-4xl bg-white border border-gray-200 shadow-sm p-8">
        
        {/* Banner Note */}
        <div className="text-center text-[13px] font-bold text-slate-800 mb-8 border-b pb-4">
          In case any issue related to application, contact us at email : mdlats[at]mazdock[dot]com or call : 022-2376-4151/4155.
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Login Form Section */}
          <div className="flex-1 w-full">
            <h2 className="text-xl font-black text-slate-800 mb-6">Login</h2>
            <p className="text-red-600 text-[11px] mb-4">* - denotes mandatory fields</p>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">User Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <User size={18} />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Username" 
                    className="gov-input !pl-10 !font-normal"
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Lock size={18} />
                  </span>
                  <input 
                    type="password" 
                    placeholder="Password" 
                    className="gov-input !pl-10 !font-normal"
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              {/* Captcha Section */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Verification code (Case Sensitive)</label>
                <div className="flex items-center gap-2">
                  <div className="bg-white border-2 border-red-200 px-4 py-2 text-green-700 italic font-bold tracking-widest text-xl select-none">
                    #OKKN5
                  </div>
                  <button type="button" className="p-2 border border-gray-300 hover:bg-gray-100 rounded-sm">
                    <Volume2 size={16} />
                  </button>
                  <button type="button" className="p-2 border border-gray-300 hover:bg-gray-100 rounded-sm">
                    <RotateCcw size={16} />
                  </button>
                </div>
                <input type="text" placeholder="Verification Code" className="gov-input max-w-[200px] !font-normal" />
              </div>
              {/* Role Selection for Testing */}
              <div className="flex gap-4 text-xs font-bold text-slate-600">
                 <label className="flex items-center gap-1"><input type="radio" name="role" checked={formData.role === 'user'} onChange={() => setFormData({...formData, role: 'user'})} /> User Login</label>
                 <label className="flex items-center gap-1"><input type="radio" name="role" checked={formData.role === 'admin'} onChange={() => setFormData({...formData, role: 'admin'})} /> Admin Login</label>
              </div>

              <div className="pt-2">
                <a href="#" className="text-mdl-blue text-xs font-bold hover:underline">Forgot Password?</a>
                <button type="submit" className="w-full mt-4 bg-mdl-navy text-white py-2.5 font-bold uppercase text-sm rounded-sm hover:bg-slate-800 shadow-md">
                  Login
                </button>
              </div>
            </form>
          </div>

          {/* Important Links Sidebar */}
          <div className="w-full md:w-72">
             <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 bg-white text-center border-b">
                   <h3 className="text-lg font-normal text-slate-700">Important Links</h3>
                </div>
                <div className="p-4 space-y-3 bg-slate-50">
                   <button className="w-full bg-mdl-navy text-white p-3 text-xs text-left rounded-sm hover:bg-blue-900 leading-tight">
                     Create New Account
                   </button>
                   <button className="w-full bg-mdl-navy text-white p-3 text-xs text-left rounded-sm hover:bg-blue-900 leading-tight">
                     Back to Job List
                   </button>
                   <button className="w-full bg-mdl-navy text-white p-3 text-xs text-left rounded-sm hover:bg-blue-900 leading-tight">
                     ReSend Verify Link
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};
export default Login;