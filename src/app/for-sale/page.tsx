'use client';

import React from 'react';

import ListingsList from '@/components/listings/ListingsList';

const PropertiesPage = () => {
  return (
    <div className="flex flex-col h-auto items-center justify-between py-10 mt-20">
      <div className="w-full items-center justify-between text-sm lg:flex">
        <ListingsList />
      </div>
    </div>
  );
};

export default PropertiesPage;
