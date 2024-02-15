'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import ImageDetails from '@components/listings/details/ImageDetails';
import OverviewCard from '@components/listings/details/OverviewCard';
// import FacilitiesCard from '@components/listings/details/FacilitiesCard';
import NeighborhoodCard from '@components/listings/details/NeighborhoodCard';
import PriceTaxHistoryCard from '@components/listings/details/PriceTaxHistoryCard';
import SimilarHouses from '@components/listings/details/SimilarHouses';
import ContactCard from '@components/listings/details/ContactCard';
import ListingInfo from '@components/listings/details/ListingInfo';
import { IListing } from '@/types/listings';
import { dummyListings } from '../../../utils/placeholder-data';
import ShareAndFavorite from '@components/listings/details/ShareAndFavorite';

type ListingDetailsProps = {
  listing?: IListing;
};

const activeTabStyle = 'border-b-4 border-secondary font-semibold';
const inactiveTabStyle = 'text-gray-500';

const ListingDetails = ({ listing }: ListingDetailsProps) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');

  // Refs for each section
  const overviewRef = useRef(null);
  const neighborhoodRef = useRef(null);
  const priceAndTaxHistoryRef = useRef(null);

  // Observer options
  // const options = {
  //   root: null,
  //   rootMargin: '0px',
  //   threshold: 0.5, // Intersection threshold
  // };

  // const handleIntersection = (entries: IntersectionObserverEntry[]) => {
  //   entries.forEach((entry) => {
  //     const { target, isIntersecting } = entry;
  //     const id = target.getAttribute('id');

  //     if (isIntersecting) {
  //       setActiveTab(id as string);
  //     }
  //   });
  // };

  // useEffect(() => {
  //   const observer = new IntersectionObserver(handleIntersection, options);

  //   // Observe each section
  //   if (overviewRef.current) {
  //     observer.observe(overviewRef.current);
  //   }

  //   if (neighborhoodRef.current) {
  //     observer.observe(neighborhoodRef.current);
  //   }

  //   if (priceAndTaxHistoryRef.current) {
  //     observer.observe(priceAndTaxHistoryRef.current);
  //   }

  //   return () => {
  //     // Cleanup on component unmount
  //     observer.disconnect();
  //   };
  // }, []);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    const element = document.getElementById(tab.toLowerCase());
    if (element) {
      const yOffset = -150;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col items-center space-y-5">
      <div className="space-y-5 w-[90%] xl-2xl:w-3/4">
        <div className="flex flex-col sm:flex-row space-y-5 sm:space-y-0 justify-between sm:items-center">
          <div className="flex items-center flex-wrap">
            <div className="flex items-center space-x-2">
              <button onClick={() => router.back()}>
                <Image
                  src="/images/listing/details/left-arrow.png"
                  alt="left arrow"
                  width={32}
                  height={32}
                />
              </button>
              <p className="text-lg">Back to Search</p>
            </div>
            {listing?.county && (
              <div className="flex items-center">
                <Image
                  src="/images/listing/details/breadcrumb_arrow.png"
                  alt="left arrow"
                  width={20}
                  height={20}
                  className="w-full h-auto"
                />
              </div>
            )}
            <div className="flex text-lg">
              {listing?.county && (
                <div className="flex">
                  <p className="uppercase">{listing.county.slice(0, 2)}</p>
                </div>
              )}
              {listing?.area && (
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
                  <p>{listing.area}</p>
                </div>
              )}
              {listing?.address && (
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
                  <p className="font-bold">{listing.address}</p>
                </div>
              )}
            </div>
          </div>
          <ShareAndFavorite />
        </div>

        <ImageDetails photos={listing?.photos} />

        <div className="flex space-x-5">
          <div className="w-full lg-xl:w-[70%] space-y-5">
            <ListingInfo
              listingInfo={{
                address: listing?.address,
                county: listing?.county,
                area: listing?.area,
                bedrooms: listing?.bedrooms,
                additionalBedrooms: listing?.additionalBedrooms,
                bathrooms: listing?.bathrooms,
                squareFeet: listing?.squareFeet,
                price: listing?.price,
                saleOrRent: listing?.saleOrRent,
                date: listing?.createdAt,
              }}
            />

            <div className="space-y-5">
              <div
                className="overflow-x-auto sticky top-20 bg-white pt-6"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex justify-around w-[640px] sm:w-auto text-base space-x-5">
                  <h3
                    onClick={() => {
                      handleTabClick('overview');
                    }}
                    className={`w-1/3 text-center cursor-pointer py-1 ${
                      activeTab === 'overview'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Overview
                  </h3>
                  {/* <h3
                    onClick={() => {
                      handleTabClick('facilities');
                    }}
                    className={`w-1/4 text-center cursor-pointer py-1 ${
                      activeTab === 'facilities'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Facilities
                  </h3> */}
                  <h3
                    onClick={() => {
                      handleTabClick('neighborhood');
                    }}
                    className={`w-1/3 text-center cursor-pointer py-1 ${
                      activeTab === 'neighborhood'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Neighborhood
                  </h3>
                  <h3
                    onClick={() => {
                      handleTabClick('price_and_tax_history');
                    }}
                    className={`w-1/3 text-center cursor-pointer py-1 ${
                      activeTab === 'price_and_tax_history'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Price and Tax history
                  </h3>
                </div>
                <hr className="w-[640px] md:w-auto" />
              </div>

              <div>
                <div id="overview" ref={overviewRef}>
                  <h2 className="text-2xl font-semibold">Overview</h2>
                  <div>
                    <OverviewCard
                      overviewData={{
                        yearBuilt: listing?.yearBuilt,
                        style: listing?.style,
                        garage: listing?.garage,
                        additionalText: listing?.additionalText,
                      }}
                    />
                  </div>
                </div>

                {/* <div id="facilities">
                  <h2 className="text-2xl font-semibold">Facilities</h2>
                  <div>
                    <FacilitiesCard />
                  </div>
                </div> */}

                <div id="neighborhood" ref={neighborhoodRef}>
                  <h2 className="text-2xl font-semibold">Neighborhood</h2>
                  <div>
                    <NeighborhoodCard />
                  </div>
                </div>

                <div id="price_and_tax_history" ref={priceAndTaxHistoryRef}>
                  <h2 className="text-2xl font-semibold">
                    Price and Tax History
                  </h2>
                  <div>
                    <PriceTaxHistoryCard />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg-xl:flex justify-start w-[30%]">
            <ContactCard
              listingAddress={{
                address: listing?.address,
                county: listing?.county,
                area: listing?.area,
              }}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center px-10 xl:px-16">
        <SimilarHouses listings={dummyListings} />
      </div>
    </div>
  );
};

export default ListingDetails;
