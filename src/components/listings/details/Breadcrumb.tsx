import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useListingsContext } from '@/context/ListingsContext';

type BreadcrumbProps = {
  breadcrumbData: {
    county?: string;
    municipality?: string;
    address?: string;
  };
};

const Breadcrumb = ({ breadcrumbData }: BreadcrumbProps) => {
  const router = useRouter();
  const { setSearchQuery } = useListingsContext();

  const handleBreadcrumbSearch = (searchText?: string) => {
    setSearchQuery(searchText);
    router.push('/for-sale');
  };

  return (
    <div className="flex">
      <div className="flex text-lg">
        {breadcrumbData?.county && (
          <div className="flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto hidden md:flex"
              />
            </div>
            <button
              className="uppercase"
              onClick={() => handleBreadcrumbSearch(breadcrumbData.county)}
            >
              {breadcrumbData.county.slice(0, 2)}
            </button>
          </div>
        )}
        {breadcrumbData?.municipality && (
          <div className="flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <button
              onClick={() =>
                handleBreadcrumbSearch(breadcrumbData.municipality)
              }
            >
              {breadcrumbData.municipality}
            </button>
          </div>
        )}
        {breadcrumbData?.address && (
          <div className="flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <button
              className="font-bold"
              onClick={() => handleBreadcrumbSearch(breadcrumbData.address)}
            >
              {breadcrumbData.address}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Breadcrumb;
