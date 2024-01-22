import React from 'react';

type PoliciesProps = {};

const Policies = (props: PoliciesProps) => {
  return (
    <div className="space-y-8 lg:space-y-0">
      <div className="border-t mx-10 lg:hidden"></div>
      <div className="flex flex-wrap justify-center items-center px-10 space-x-4 text-sm text-gray-700">
        <div className="flex-1 border-t-2 hidden lg:flex"></div>
        <p className="">Terms & Conditions</p>
        <div className="flex items-center space-x-4">
          <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
          <p>Privacy Policy</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
          <p>Cookie Policy</p>
        </div>
        <div className="hidden flex-1 border-t-2 lg:flex"></div>
      </div>
    </div>
  );
};

export default Policies;
