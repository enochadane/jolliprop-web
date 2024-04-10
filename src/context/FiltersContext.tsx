'use client';

import React, { createContext, useContext, useState } from 'react';

import { dropdownItemType } from '@/types/listings';
import { FiltersContextType } from '@/types/filters';

const FiltersContext = createContext<FiltersContextType>({
  openDropdown: '',
  activeTab: 'all',
  selectedTypes: [],
  selectedBudget: {
    text: 'Any',
    value: 10000000000,
  },
  selectedBeds: {
    text: 'Any',
    value: 0,
  },
  selectedBaths: {
    text: 'Any',
    value: 0,
  },
  isApplyingFilters: false,
  selectedFilters: 0,
  setOpenDropdown: () => {},
  setActiveTab: () => {},
  setSelectedTypes: () => {},
  setSelectedBudget: () => {},
  setSelectedBeds: () => {},
  setSelectedBaths: () => {},
  setIsApplyingFilters: () => {},
  setSelectedFilters: () => {},
});

export const FiltersContextWrapper = (props: any) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedTypes, setSelectedTypes] = useState<dropdownItemType[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<dropdownItemType>({
    text: 'Any',
    value: 10000000000,
  });
  const [selectedBeds, setSelectedBeds] = useState<dropdownItemType>({
    text: 'Any',
    value: 0,
  });
  const [selectedBaths, setSelectedBaths] = useState<dropdownItemType>({
    text: 'Any',
    value: 0,
  });
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<number>(0);

  const sharedState: FiltersContextType = {
    openDropdown,
    activeTab,
    selectedTypes,
    selectedBudget,
    selectedBeds,
    selectedBaths,
    isApplyingFilters,
    selectedFilters,
    setOpenDropdown,
    setActiveTab,
    setSelectedTypes,
    setSelectedBudget,
    setSelectedBeds,
    setSelectedBaths,
    setIsApplyingFilters,
    setSelectedFilters,
  };

  return (
    <FiltersContext.Provider value={sharedState}>
      {props.children}
    </FiltersContext.Provider>
  );
};

export const useFiltersContext = () => {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error('useFilterContext must be used within a FilterProvider');
  }
  return context;
};
