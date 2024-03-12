import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@components/common/PrimaryButton';
import { useAuthPopupContext } from '@/context/AuthPopupContext';

const AuthPopup = () => {
  const { setShowAuthPopup } = useAuthPopupContext();

  return (
    <div className="w-[450px] bg-white px-5 py-5 space-y-10 shadow-lg border rounded-xl">
      <div className="flex space-x-2">
        <div>
          <h2 className="text-2xl font-semibold">
            Login to your account to use this feature
          </h2>

          <p className="text-base font-medium text-slate-gray-600">
            Join to find 500k+ properties in Canada, and save your favorite
            properties
          </p>
        </div>
        <div>
          <button
            className="bg-misty-gray p-2 rounded-full cursor-pointer"
            onClick={() => setShowAuthPopup(false)}
          >
            <div className="w-6">
              <Image
                src="/images/listing/close.png"
                alt="close-icon"
                width={50}
                height={50}
                className="w-full h-auto"
              />
            </div>
          </button>
        </div>
      </div>
      <div className="space-y-3">
        <div className="">
          <PrimaryButton
            label="Sign in"
            className="w-full py-3 text-white font-semibold"
            onClick={() => {}}
          />
        </div>
        <div>
          <PrimaryButton
            label="Create account"
            className="w-full py-3 bg-white text-slate-gray-700 font-medium border"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default AuthPopup;
