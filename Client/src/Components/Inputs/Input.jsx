import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';

const Input = ({ value, onChange, label, placeholder, type }) => { 
  const [showPassword, setshowPassword] = useState(false);

  const toggleShowPassword = () => {
    setshowPassword(!showPassword);
  };

  return (
    <div className="w-full">
      <label className="block text-sm text-[#424874] font-medium mb-1">{label}</label>
      <div className="flex items-center bg-[#f5eff8] border border-[#A6B1E1] rounded-md px-3 py-2">
        <input
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          placeholder={placeholder}
          className="w-full bg-transparent text-[#424874] placeholder-[#A6B1E1]/70 outline-none"
          value={value}
          onChange={onChange}
        />

        {type === 'password' && (
          <button type="button" onClick={toggleShowPassword}>
            {showPassword ? (
              <FaRegEye size={20} className="text-[#424874]" />
            ) : (
              <FaRegEyeSlash size={20} className="text-[#A6B1E1]" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
