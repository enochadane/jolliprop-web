'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';

type MenuItemProps = {
  onClose: () => void;
  name?: string;
  scrollToRef: any;
};

const MenuItem = ({ onClose, name, scrollToRef }: MenuItemProps) => {
  useEffect(() => {
    // Disable scrolling when the MenuItem component mounts
    document.body.style.overflow = 'hidden';
    // Re-enable scrolling when the MenuItem component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleButtonClick = (ref: any) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  return (
    <div className="fixed flex-col justify-between p-5 bg-white border-t mt-14 z-50 right-0 left-0 bottom-0 top-7">
      <div className="relative">
        <div className="flex flex-col items-start pl-5 space-y-3">
          <p className="text-xl font-semibold" style={{ lineHeight: '24.5px' }}>
            {name}
          </p>
          <button onClick={() => handleButtonClick(scrollToRef.about)}>
            About Me
          </button>
          <button onClick={() => handleButtonClick(scrollToRef.services)}>
            My Services
          </button>
          <button onClick={() => handleButtonClick(scrollToRef.testimonials)}>
            Testimonials
          </button>
          <button onClick={() => handleButtonClick(scrollToRef.testimonials)}>
            Video Testimonials
          </button>
        </div>
        <div className="absolute top-0 right-0">
          <button
            onClick={() => {
              onClose();
            }}
          >
            <Image
              src="/images/listing/close.png"
              alt="close-icon"
              width={24}
              height={24}
              className="w-full h-auto"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
