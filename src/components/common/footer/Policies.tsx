import React from 'react';

const Policies = () => {
  return (
    <div className="space-y-8 lg:space-y-0">
      <div className="border-t mx-10 lg:hidden"></div>
      <div className="flex flex-wrap justify-center items-center mx-10 text-sm text-gray-700">
        <div className="flex-1 border-t-2 hidden lg:flex mr-4"></div>
        <p className="">Terms & Conditions</p>
        <div className="flex items-center">
          <div className="border rounded-full w-1.5 h-1.5 bg-gray-300 mx-4"></div>
          <p>Privacy Policy</p>
        </div>
        <div className="flex items-center">
          <div className="border rounded-full w-1.5 h-1.5 bg-gray-300 mx-4"></div>
          <p>Cookie Policy</p>
        </div>
        <div className="hidden flex-1 border-t-2 lg:flex ml-4"></div>
      </div>
    </div>
  );
};

export default Policies;
