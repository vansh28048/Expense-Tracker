import React, { useRef, useState } from "react";
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="w-20 h-20 flex items-center justify-center bg-[#DCD6F7] rounded-full relative shadow-sm">
          <LuUser className="text-4xl text-[#424874]" />

          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center bg-[#A6B1E1] text-white rounded-full absolute -bottom-1 -right-1 shadow hover:bg-[#8d9add] transition"
            onClick={onChooseFile}
          >
            <LuUpload />
          </button>
        </div>
      ) : (
        <div className="relative">
          <img
            src={previewUrl}
            alt="profile preview"
            className="w-20 h-20 rounded-full object-cover border-2 border-[#A6B1E1] shadow-md"
          />
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center bg-[#424874] text-white rounded-full absolute -bottom-1 -right-1 hover:bg-[#5a5f8c] transition"
            onClick={handleRemoveImage}
          >
            <LuTrash />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePhotoSelector;
