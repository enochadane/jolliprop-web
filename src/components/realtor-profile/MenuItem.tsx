import React from 'react';
import Image from 'next/image';

type MenuItemProps = {
  onClose: () => void;
};

const MenuItem = ({ onClose }: MenuItemProps) => {
  return (
    <div className="fixed flex flex-col bg-white border-t mt-14 z-50 right-0 left-0 bottom-0 top-7">
      <div className="flex justify-between p-5">
        <p className="text-xl font-semibold" style={{ lineHeight: '24.5px' }}>
          Leonardo L.
        </p>
        <button
          onClick={() => {
            onClose();
          }}
        >
          <Image
            src="/images/listing/close.png"
            alt="close-icon"
            width={32}
            height={32}
            className="w-full h-auto"
          />
        </button>
      </div>
      <div className="flex flex-col items-start pl-5 space-y-3">
        <button>About Me</button>
        <button>My Services</button>
        <button>Testimonials</button>
        <button>Video Testimonials</button>
      </div>
    </div>
  );
};

export default MenuItem;
