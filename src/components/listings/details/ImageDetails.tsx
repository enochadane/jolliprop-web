'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

import { formatAddress } from '@/utils/formatAddress';
import PrimaryButton from '@/components/common/PrimaryButton';
import { useAuthContext } from '@/context/AuthContext';

type ImageDetailsProps = {
  photos?: string[];
  listingInfo: {
    address?: string;
    county?: string;
    municipality?: string;
    bedrooms?: number;
    additionalBedrooms?: number;
    bathrooms?: number;
    squareFeet?: string;
  };
};

const ImageDetails = ({ photos, listingInfo }: ImageDetailsProps) => {
  const router = useRouter();
  const pathName = usePathname();

  const { setShowAuthPopup, setTriggeredByFeature } = useAuthContext();
  const leftImagesRef = useRef<Array<HTMLDivElement | null>>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );
  const [bucketURL, setBucketURL] = useState(null);

  useEffect(() => {
    async function fetchBucketName() {
      const response = await fetch('/api/get-bucket-name');
      const data = await response.json();
      setBucketURL(data.bucketName);
    }

    fetchBucketName();
  }, []);

  const handleCloseImageViewer = () => {
    router.push(pathName);
  };

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);

    const leftImage = document.getElementById(`leftImage-${index}`);
    if (leftImage) {
      leftImage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = leftImagesRef.current.findIndex(
              (ref) => ref === entry.target
            );
            setSelectedImageIndex(index);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 1 }
    );
    leftImagesRef.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-white px-5 lg:px-10">
      <div className="flex flex-col lg:flex-row justify-between">
        <div className="space-y-2">
          <p className="sm:text-2xl hidden md-lg:flex font-bold">
            {formatAddress(
              listingInfo.address,
              listingInfo.municipality,
              listingInfo.county
            )}
          </p>
          <p className="sm:text-2xl md-lg:hidden font-bold">
            {formatAddress(
              listingInfo.municipality,
              listingInfo.county
            )}
          </p>
          <div className="">
            <div className="flex items-center justify-start space-x-1 sm:space-x-5 text-xs sm:text-base font-medium">
              {listingInfo.bedrooms && (
                <div className="flex space-x-2">
                  <Image
                    src="/images/listing/bed.png"
                    alt="bed icon"
                    width={20}
                    height={20}
                  />
                  <span className="">
                    {`${listingInfo.bedrooms} ${
                      listingInfo.additionalBedrooms
                        ? `+ ${listingInfo.additionalBedrooms} `
                        : ''
                    }`}
                    Bed
                  </span>
                </div>
              )}

              {listingInfo.bathrooms && (
                <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
              )}

              {listingInfo.bathrooms && (
                <div className="flex space-x-2">
                  <Image
                    src="/images/listing/shower.png"
                    alt="shower icon"
                    width={20}
                    height={20}
                  />
                  <span className="">{listingInfo.bathrooms} Bath</span>
                </div>
              )}

              {listingInfo.squareFeet && (
                <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
              )}

              {listingInfo.squareFeet && (
                <div className="flex items-center space-x-2">
                  <Image
                    src="/images/listing/details/resize-square-black.png"
                    alt="shower icon"
                    width={20}
                    height={20}
                  />
                  <span className="">
                    {listingInfo.squareFeet}
                    <sup>2</sup>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between space-x-2 mt-2 lg:mt-0">
          <div className="flex space-x-2">
            <div className="w-9">
              <Image
                src="/images/listing/details/gray-share.png"
                alt="close-icon"
                width={50}
                height={50}
                className="w-full h-auto"
              />
            </div>
            <button
              className="w-9"
              onClick={() => {
                setShowAuthPopup(true);
                setTriggeredByFeature(true);
              }}
            >
              <Image
                src="/images/listing/details/gray-favorite.png"
                alt="close-icon"
                width={50}
                height={50}
                className="w-full h-auto"
              />
            </button>
          </div>
          <div className="hidden lg:flex">
            <PrimaryButton
              label="Contact Ashley Reid"
              className="py-2 text-xs sm:text-base text-white font-semibold"
              onClick={() => {}}
            />
          </div>
          <button
            className="bg-misty-gray p-2 rounded-full cursor-pointer"
            onClick={handleCloseImageViewer}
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
      <div className="flex items-center space-x-5 fixed inset-0 m-5 lg:m-10 mt-36 lg:mt-24">
        <div
          className="grid grid-cols-1 gap-4 h-full w-full md:w-5/6 overflow-y-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {bucketURL &&
            photos &&
            photos.map((photo, index) => (
              <div
                key={index}
                id={`leftImage-${index}`}
                ref={(ref) => (leftImagesRef.current[index] = ref)}
              >
                <Image
                  src={`${bucketURL}/${photo}`}
                  alt={`Image ${index}`}
                  width={700}
                  height={200}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            ))}
        </div>
        <div
          className="hidden md:grid grid-cols-1 gap-2 h-full w-1/6 overflow-y-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {bucketURL &&
            photos &&
            photos.map((photo, index) => (
              <div key={index} onClick={() => handleImageClick(index)}>
                <Image
                  src={`${bucketURL}/${photo}`}
                  alt={`Image ${index}`}
                  width={250}
                  height={200}
                  className={`w-full h-auto rounded-lg cursor-pointer ${
                    selectedImageIndex === index
                      ? 'border-4 border-primary'
                      : ''
                  }`}
                />
              </div>
            ))}
        </div>
      </div>
      <div className="lg:hidden z-50 fixed bottom-0 left-0 right-0 mx-10 mb-4">
        <PrimaryButton
          label="Contact Ashley Reid"
          className="py-2 text-xs sm:text-base text-white font-semibold w-full"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default ImageDetails;
