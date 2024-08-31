'use client';

/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from 'use-places-autocomplete';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

type PlacesProps = {
  onAddressSelect: (
    address: string,
    latLng: { lat: number; lng: number }
  ) => void;
};

const Places = ({ onAddressSelect }: PlacesProps) => {
  const {
    ready,
    value,
    setValue,
    suggestions: { status, data },
    clearSuggestions,
  } = usePlacesAutocomplete({
    debounce: 300,
  });

  const handleSelect = async (
    event: React.SyntheticEvent,
    selectedOption: { label: string; value: string } | null
  ) => {
    if (!selectedOption) return;

    const address = selectedOption.label;
    setValue(address, false);
    clearSuggestions();

    try {
      const results = await getGeocode({ address });
      const { lat, lng } = await getLatLng(results[0]);

      onAddressSelect(address, { lat, lng });
    } catch (error) {
      console.error('Error getting geocode or lat/lng: ', error);
    }
  };

  const options = data.map(({ place_id, description }) => ({
    label: description,
    value: place_id,
  }));

  return (
    <div>
      <Autocomplete
        options={options}
        getOptionLabel={(option) => option.label}
        onInputChange={(event, newInputValue) => setValue(newInputValue)}
        onChange={(event, value) => handleSelect(event, value)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Where's your home located?"
            variant="outlined"
            disabled={!ready}
          />
        )}
      />
    </div>
  );
};

export default Places;
