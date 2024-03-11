'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import FilterOptions from '@/components/common/header/filters/FilterOptions';
import { useListingsContext } from '@/context/ListingsContext';
import { dropdownItemType } from '@/types/listings';
import BudgetFilter from '@components/common/header/filters/BudgetFilter';
import BedsFilter from '@components/common/header/filters/BedsFilter';
import BathsFilter from '@components/common/header/filters/BathsFilter';
import TypeFilter from '@components/common/header/filters/TypeFilter';

const Filterbar = () => {
  const router = useRouter();
  const dropdownRef = useRef(null);
  const { filters, setFilters } = useListingsContext();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.dropdown-button') &&
        !(event.target as HTMLElement).closest('.filter-dropdown-container')
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isApplyingFilters) {
      applyTypeFilters();
      setIsApplyingFilters(false);
    }
  }, [isApplyingFilters]);

  const handleDropdownToggle = (dropdown: string | null) => {
    setOpenDropdown((prevDropdown) =>
      prevDropdown === dropdown ? null : dropdown
    );
  };

  const handleTypeCheckboxChange = (item: dropdownItemType) => {
    if (item.text === 'Any') {
      setSelectedTypes([]);
      setOpenDropdown(null);
    } else {
      if (
        selectedTypes.some(
          (selectedItem) => selectedItem.value === item.value
        ) &&
        item.text !== 'Any'
      ) {
        const updatedSelectedTypes = selectedTypes.filter((selectedItem) => {
          return selectedItem.value !== item.value;
        });
        setSelectedTypes(updatedSelectedTypes);
      } else {
        setSelectedTypes([...selectedTypes, item]);
      }
    }
    setIsApplyingFilters(true);
    router.push('/for-sale');
  };

  const applyTypeFilters = () => {
    if (selectedTypes.length > 0) {
      setFilters({
        ...filters,
        type_own1_out: { set: selectedTypes.map((type) => type.value) },
      });
    } else {
      setFilters({
        ...filters,
        type_own1_out: {},
      });
    }
  };

  const handleBudgetSelect = (budget: dropdownItemType) => {
    setSelectedBudget(budget);
    setFilters({ ...filters, page: 0, lp_dol: { max: budget.value } });
    setOpenDropdown(null);
    router.push('/for-sale');
  };

  const handleBedsSelect = (beds: dropdownItemType) => {
    setSelectedBeds(beds);
    setFilters({ ...filters, page: 0, br: { min: beds.value } });
    setOpenDropdown(null);
    router.push('/for-sale');
  };

  const handleBathsSelect = (baths: dropdownItemType) => {
    setSelectedBaths(baths);
    setFilters({ ...filters, page: 0, bath_tot: { min: baths.value } });
    setOpenDropdown(null);
    router.push('/for-sale');
  };

  const closeFilters = () => {
    handleDropdownToggle(null);
  };

  return (
    <div className="flex justify-end lg:justify-between space-x-4 items-center lg:w-full">
      <div className="hidden lg:flex space-x-4">
        <BudgetFilter
          dropdownRef={dropdownRef}
          handleDropdownToggle={handleDropdownToggle}
          openDropdown={openDropdown}
          selectedBudget={selectedBudget}
          handleBudgetSelect={handleBudgetSelect}
          variant="bar"
        />

        <BedsFilter
          dropdownRef={dropdownRef}
          handleDropdownToggle={handleDropdownToggle}
          openDropdown={openDropdown}
          selectedBeds={selectedBeds}
          handleBedsSelect={handleBedsSelect}
          variant="bar"
        />

        <BathsFilter
          dropdownRef={dropdownRef}
          handleDropdownToggle={handleDropdownToggle}
          openDropdown={openDropdown}
          selectedBaths={selectedBaths}
          handleBathsSelect={handleBathsSelect}
          variant="bar"
        />

        <TypeFilter
          dropdownRef={dropdownRef}
          handleDropdownToggle={handleDropdownToggle}
          openDropdown={openDropdown}
          selectedTypes={selectedTypes}
          handleTypeCheckboxChange={handleTypeCheckboxChange}
          applyTypeFilters={applyTypeFilters}
          variant="bar"
        />
      </div>
      <div className="flex w-7">
        <div className="lg:hidden relative flex items-center w-full filter-dropdown-container">
          <button
            className="cursor-pointer w-full dropdown-button"
            onClick={() => {
              handleDropdownToggle('filters');
            }}
          >
            {openDropdown === 'filters' ? (
              <Image
                src="/images/listing/close.png"
                alt="close-icon"
                width={32}
                height={32}
                className="w-full h-auto"
              />
            ) : (
              <Image
                src="/images/filters/Filters.png"
                alt="filter-icon"
                width={32}
                height={32}
                className="w-full h-auto"
              />
            )}
          </button>
          {openDropdown === 'filters' && (
            <FilterOptions
              dropdownRef={dropdownRef}
              closeFilters={closeFilters}
            />
          )}
        </div>
        <div className="hidden lg:flex relative w-full filter-dropdown-container">
          <button
            className="cursor-pointer dropdown-button"
            onClick={() => {
              handleDropdownToggle('filters');
            }}
          >
            <Image
              src="/images/filters/Filters.png"
              alt="filter-icon"
              width={32}
              height={32}
              className="w-full h-auto"
            />
          </button>
          {openDropdown === 'filters' && (
            <FilterOptions
              dropdownRef={dropdownRef}
              closeFilters={closeFilters}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Filterbar;
