'use client';

/* global google */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react';
import { Library } from '@googlemaps/js-api-loader';
import { useJsApiLoader } from '@react-google-maps/api';
import { Input } from '../ui/input';

type PlacesProps = {
  onAddressSelect: (
    address: string,
    latLng: { lat: number; lng: number }
  ) => void;
};

const libs: Library[] = ['places'];

const Places = ({ onAddressSelect }: PlacesProps) => {
  const [autoComplete, setAutoComplete] =
    useState<google.maps.places.Autocomplete | null>(null);

  console.log(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY, 'process next env.');

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
    libraries: libs,
  });

  const placeAutoCompleteRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isLoaded) {
      const gAutoComplete = new google.maps.places.Autocomplete(
        placeAutoCompleteRef.current as HTMLInputElement,
        {
          fields: ['formatted_address', 'geometry', 'name'],
          componentRestrictions: {
            country: ['ca'],
          },
        }
      );

      setAutoComplete(gAutoComplete);
    }
  }, [isLoaded]);

  useEffect(() => {
    if (autoComplete) {
      autoComplete.addListener('place_changed', () => {
        const place = autoComplete.getPlace();
        const position = place.geometry?.location;

        if (position) {
          const lat = position.lat();
          const lng = position.lng();
          onAddressSelect(place.formatted_address as string, { lat, lng });
        }
      });
    }
  });

  return (
    <div>
      <Input ref={placeAutoCompleteRef} />
    </div>
  );
};

export default Places;
