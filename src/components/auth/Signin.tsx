import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@components/common/PrimaryButton';

const Signin = () => {
  return (
    <div className="space-y-4 pb-12">
      <button className="flex justify-center w-full px-5 py-2 space-x-5 border rounded-3xl">
        <div className="w-6">
          <Image
            src="/images/google.png"
            alt="close-icon"
            width={50}
            height={50}
            className="w-full h-auto"
          />
        </div>
        <span className="text-base font-semibold text-custom-gray-700">
          Sign in with Google
        </span>
      </button>
      <div>
        <PrimaryButton
          label="Create an account"
          className="w-full py-2 bg-white text-slate-gray-700 font-medium border"
          onClick={() => {}}
        />
      </div>

      <div className="flex items-center space-x-5">
        <div className="w-full border-t"></div>
        <p className="text-custom-gray-500">or</p>
        <div className="w-full border-t"></div>
      </div>

      <div className="space-y-2">
        <div>
          <label className="text-custom-gray-700 font-medium text-sm">
            Email address
          </label>
          <input
            type="text"
            className="px-2 py-1 border rounded-md w-full text-custom-gray-500 outline-none"
            placeholder="Enter email address"
          />
        </div>

        <div>
          <label className="text-custom-gray-700 font-medium text-sm">
            Password
          </label>
          <div className="flex items-center rounded-md border w-full text-custom-gray-500 px-2 py-1 outline-none">
            <input
              type="text"
              className="bg-transparent focus:outline-none w-full"
              placeholder="Enter password"
            />
            <div className="w-4">
              <Image
                src="/images/eye.png"
                alt="close-icon"
                width={0}
                height={0}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <p className="text-sm text-custom-gray-600">Forgot password?</p>
        </div>

        <div className="pt-8">
          <PrimaryButton
            label="Sign in"
            className="w-full py-3 text-white font-semibold"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default Signin;
