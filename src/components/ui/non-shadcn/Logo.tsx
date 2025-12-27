"use client";

import Image from "next/image";

const Logo = () => {
  return (
    <div className="relative">
      <div 
        className="w-36 h-36 rounded-[100px] flex items-center justify-center relative overflow-hidden bg-gradient-to-r from-slate-700 to-gray-500"
        style={{
          // background: 'linear-gradient(180deg, rgb(14, 18, 41) -278%, rgb(255, 255, 255) 136%)',
          boxShadow: 'rgba(122, 122, 122, 0.58) 0px 0.706592px 0.989229px -0.541667px, rgba(122, 122, 122, 0.57) 0px 1.80656px 2.52919px -1.08333px, rgba(122, 122, 122, 0.55) 0px 3.62176px 5.07046px -1.625px, rgba(122, 122, 122, 0.52) 0px 6.8656px 9.61184px -2.16667px, rgba(122, 122, 122, 0.46) 0px 13.6468px 19.1055px -2.70833px, rgba(122, 122, 122, 0.32) 0px 30px 42px -3.25px'
        }}
      >
        <div 
          className="w-30 h-30 rounded-[100px] flex items-center justify-center relative overflow-hidden "
          style={{
            background: 'linear-gradient(180deg, rgb(14, 18, 41) -278%, rgb(255, 255, 255) 136%)',
            boxShadow: 'rgba(16, 49, 77, 0.24) 0px 0.706592px 0.706592px -0.666667px, rgba(16, 49, 77, 0.23) 0px 1.80656px 1.80656px -1.33333px, rgba(16, 49, 77, 0.22) 0px 3.62176px 3.62176px -2px, rgba(16, 49, 77, 0.2) 0px 6.8656px 6.8656px -2.66667px, rgba(16, 49, 77, 0.16) 0px 13.6468px 13.6468px -3.33333px, rgba(16, 49, 77, 0.06) 0px 30px 30px -4px'
          }}
        >
          <Image
            src="/iconxx.png"
            alt="3RP TECHNETIUM_Icon"
            width={50}
            height={50}
            className="object-fit p-6 w-full h-full "
          />
        </div>
      </div>
    </div>
  );
};

export default Logo; 