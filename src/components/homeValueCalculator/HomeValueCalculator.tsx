import React, { useState } from 'react';

import { HomeDetails } from '@/types/homeValueEstimate';
import Places from '@components/homeValueCalculator/Places';
import Script from 'next/script';

export default function HomeValueCalculator() {
  const [homeDetails, setHomeDetails] = useState<HomeDetails>({
    latitude: 43.8461256,
    longitude: -79.0241983,
    squareFootage: 1500,
    lotSize: 2000,
    yearBuilt: 2005,
    neighborhood: 'South West',
    hasPool: false,
    street: 'Milham',
  });
  const [googleApiLoaded, setGoogleApiLoaded] = useState(false);

  const [estimatedValue, setEstimatedValue] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setHomeDetails((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : value === ''
          ? ''
          : type === 'number'
          ? Number(value)
          : value,
    }));
  };

  const handleAddressSelect = (
    address: string,
    latLng: { lat: number; lng: number }
  ) => {
    setHomeDetails((prev) => ({
      ...prev,
      street: address,
      latitude: latLng.lat,
      longitude: latLng.lng,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEstimatedValue(null);

    const response = await fetch('/api/calculate-home-value', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ homeDetails }),
    });

    const data = await response.json();
    setEstimatedValue(data.estimatedHomeValue);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from(new Array(100), (val, index) => currentYear - index);

  return (
    <div className="max-w-lg mx-auto p-4 bg-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Home Value Estimator</h2>
      <Script
        src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDfrRmn7b83K5O9Hr_V_ZjHEJaoV0i7YOM&amp;libraries=places"
        onLoad={() => setGoogleApiLoaded(true)}
      ></Script>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          {googleApiLoaded && <Places onAddressSelect={handleAddressSelect} />}
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="squareFootage"
              className="block text-sm font-medium text-gray-700"
            >
              Square Footage
            </label>
            <input
              type="number"
              id="squareFootage"
              name="squareFootage"
              value={homeDetails.squareFootage}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/2">
            <label
              htmlFor="lotSize"
              className="block text-sm font-medium text-gray-700"
            >
              Lot Size (sq ft)
            </label>
            <input
              type="number"
              id="lotSize"
              name="lotSize"
              value={homeDetails.lotSize}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="yearBuilt"
              className="block text-sm font-medium text-gray-700"
            >
              Year Built
            </label>
            <select
              id="yearBuilt"
              name="yearBuilt"
              value={homeDetails.yearBuilt}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="w-1/2">
            <label
              htmlFor="neighborhood"
              className="block text-sm font-medium text-gray-700"
            >
              Neighborhood
            </label>
            <input
              type="text"
              id="neighborhood"
              name="neighborhood"
              value={homeDetails.neighborhood}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="hasPool" className="inline-flex items-center">
            <input
              type="checkbox"
              id="hasPool"
              name="hasPool"
              checked={homeDetails.hasPool}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Does the home have a pool?
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white font-bold py-2 px-4 rounded-md"
        >
          Estimate Value
        </button>
      </form>

      {estimatedValue !== null && (
        <div className="mt-4">
          <h3 className="text-lg font-medium">Estimated Home Value</h3>
          <p className="text-2xl text-green-600 font-bold">
            ${estimatedValue.toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
