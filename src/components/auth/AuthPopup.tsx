'use client';

import React, { useState } from 'react';
import Image from 'next/image';

import PrimaryButton from '@components/common/PrimaryButton';
import { useAuthPopupContext } from '@/context/AuthPopupContext';
import Signin from '@components/auth/Signin';

const AuthPopup = () => {
  const { setShowAuthPopup, triggeredByFeature, setTriggeredByFeature } =
    useAuthPopupContext();
  const [showSignin, setShowSignin] = useState(false);

  return (
    <div className="w-[450px] bg-white px-5 py-5 space-y-10 shadow-lg border rounded-xl">
      <div className="flex flex-col-reverse items-end sm:flex-row sm:items-start space-x-2">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold w-11/12 sm:w-full">
            Login to your account{' '}
            {triggeredByFeature && <span>to use this feature</span>}
          </h2>

          <p className="text-base font-medium text-slate-gray-600">
            Join to find 500k+ properties in Canada, and save your favorite
            properties
          </p>
        </div>
        <div>
          <button
            className="bg-misty-gray p-2 rounded-full cursor-pointer"
            onClick={() => {
              setShowAuthPopup(false);
              setTriggeredByFeature(false);
            }}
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
      {!showSignin ? (
        <div className="space-y-3">
          <div className="">
            <PrimaryButton
              label="Sign in"
              className="w-full py-3 text-white font-semibold"
              onClick={() => setShowSignin(true)}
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
      ) : (
        <Signin />
      )}
    </div>
  );
};

export default AuthPopup;
