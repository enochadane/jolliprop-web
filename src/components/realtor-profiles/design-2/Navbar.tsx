import PrimaryButton from '@/components/common/PrimaryButton';
import React from 'react';
import { HiMiniMagnifyingGlass } from 'react-icons/hi2';

const Navbar = () => {
  return (
    <div className="flex justify-between items-center w-full px-5 py-5">
      <div className="">
        <h2 className="text-3xl font-extrabold">Ashley Reid</h2>
      </div>
      <div className="">
        <div className="hidden lg:flex space-x-8">
          <button>About Me</button>
          <button>My Services</button>
          <button>Testimonials</button>
          <button>Video Testimonials</button>
        </div>
      </div>
      <div className="flex items-center space-x-8">
        <div className="flex items-center justify-start">
          <div className="flex items-center justify-start space-x-2 rounded-full border w-full bg-white px-2 py-2 focus:outline-none">
            <HiMiniMagnifyingGlass className="pl-2 h-7 w-7" />
            <input
              type="text"
              placeholder="Search properties"
              className="bg-transparent focus:outline-none w-full"
            />
          </div>
        </div>
        <div className="">
          <PrimaryButton
            className="text-white font-semibold bg-golden-tangerine py-2.5"
            label="Sign Up"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
