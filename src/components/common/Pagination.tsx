import React from 'react';

const Pagination = () => {
  return (
    <div className="flex justify-between items-center px-16 py-10">
      <div className="text-gray-700 text-base font-medium">
        Showing results 1-24 of 1,294
      </div>
      <div className="space-x-2 text-base font-semibold text-gray-500">
        <span className="px-4 py-3 border rounded-lg bg-blue-200 text-blue-800">
          1
        </span>
        <span className="px-4 py-3 border rounded-lg cursor-pointer">2</span>
        <span className="px-4 py-3 border rounded-lg cursor-pointer">3</span>
        <span className="px-4 py-3 border rounded-lg cursor-pointer">4</span>
        <span className="px-4 py-3 border rounded-lg cursor-pointer">...</span>
        <span className="px-4 py-3 border rounded-lg cursor-pointer">28</span>
      </div>
    </div>
  );
};

export default Pagination;
