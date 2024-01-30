import React from 'react';
import Image from 'next/image';

import PrimaryButton from '../../../components/common/PrimaryButton';

type Props = {};

const ContactCard = (props: Props) => {
  return (
    <div className="w-full 2xl:w-2/3 bg-white px-5 py-5 shadow-lg border rounded-xl h-[480px]">
      <div>
        <p className="text-lg font-semibold">More about this property</p>
        <p className="text-sm text-gray-500">
          Do you want to have a schedule tour or want to know more about this
          property
        </p>
      </div>
      <div className="space-y-4 py-5">
        <div className="flex items-center justify-start space-x-2 rounded-full bg-input-bg px-4 py-2 focus:outline-none">
          <Image
            src="/images/icons/profile.png"
            alt="shower icon"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Enter full name"
            className="bg-transparent focus:outline-none w-48 md:w-64"
          />
        </div>
        <div className="flex items-center justify-start space-x-2 rounded-full bg-input-bg px-4 py-2 focus:outline-none">
          <Image
            src="/images/listing/email.png"
            alt="shower icon"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Enter email address"
            className="bg-transparent focus:outline-none w-48 md:w-64"
          />
        </div>
        <div className="flex items-center justify-start space-x-2 rounded-full bg-input-bg px-4 py-2 focus:outline-none">
          <Image
            src="/images/listing/details/phone.png"
            alt="shower icon"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Enter phone number"
            className="bg-transparent focus:outline-none w-48 md:w-64"
          />
        </div>

        <div className="flex items-start justify-start space-x-2 rounded-2xl bg-input-bg px-4 py-2 h-28 focus:outline-none">
          <textarea
            defaultValue="I would like more information regarding a property at 4302-33 Lombard Street, Toronto, ON"
            className="bg-transparent focus:outline-none w-full h-24"
          />
        </div>
      </div>
      <div className="">
        <PrimaryButton
          label="Send Request"
          onClick={() => {}}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default ContactCard;
