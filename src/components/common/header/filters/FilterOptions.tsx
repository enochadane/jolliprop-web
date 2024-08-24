'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import PrimaryButton from '@components/common/PrimaryButton';
import { dropdownItemType } from '@/types/listings';
import { useListingsContext } from '@/context/ListingsContext';
import BudgetFilter from '@components/common/header/filters/BudgetFilter';
import BedsFilter from '@components/common/header/filters/BedsFilter';
import BathsFilter from '@components/common/header/filters/BathsFilter';
import TypeFilter from '@components/common/header/filters/TypeFilter';
import { useFiltersContext } from '@/context/FiltersContext';

type DropdownProps = {
  dropdownRef: any;
  closeFilters: () => void;
};

const FilterOptions = ({ dropdownRef, closeFilters }: DropdownProps) => {
  const router = useRouter();
  const { filters, setFilters } = useListingsContext();
  const {
    activeTab,
    selectedFilters,
    selectedTypes,
    selectedBudget,
    selectedBeds,
    selectedBaths,
    setActiveTab,
    setSelectedFilters,
    setSelectedTypes,
    setSelectedBudget,
    setSelectedBeds,
    setSelectedBaths,
  } = useFiltersContext();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.dropdown-button')
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleDropdownToggle = (dropdown: string) => {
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

    setSelectedFilters((prevCount) => {
      return item.text === 'Any' ? prevCount : prevCount + 1;
    });
  };

  const handleSaleOrRentFilter = async (s_r: string) => {
    setFilters({ ...filters, page: 0, s_r: { eq: s_r } });
    if (s_r === 'Sale') {
      router.push('/for-sale');
    }
  };

  const handleBudgetSelect = (budget: dropdownItemType) => {
    setSelectedBudget(budget);
    setOpenDropdown(null);
    setSelectedFilters((prevCount) =>
      budget.text === 'Any'
        ? prevCount > 0
          ? prevCount - 1
          : prevCount
        : prevCount + 1
    );
  };

  const handleBedsSelect = (beds: dropdownItemType) => {
    setSelectedBeds(beds);
    setOpenDropdown(null);
    setSelectedFilters((prevCount) =>
      beds.text === 'Any'
        ? prevCount > 0
          ? prevCount - 1
          : prevCount
        : prevCount + 1
    );
  };

  const handleBathsSelect = (baths: dropdownItemType) => {
    setSelectedBaths(baths);
    setOpenDropdown(null);
    setSelectedFilters((prevCount) =>
      baths.text === 'Any'
        ? prevCount > 0
          ? prevCount - 1
          : prevCount
        : prevCount + 1
    );
  };

  const handleApplyFilters = () => {
    const newFilters: any = {
      ...filters,
      page: 0,
    };

    if (selectedTypes.length > 0) {
      newFilters.type_own1_out = {
        set: selectedTypes.map((type) => type.value),
      };
    }

    if (selectedBudget.value !== 10000000000) {
      newFilters.lp_dol = { max: selectedBudget.value };
    }

    if (selectedBeds.value !== 0) {
      newFilters.br = { min: selectedBeds.value };
    }

    if (selectedBaths.value !== 0) {
      newFilters.bath_tot = { min: selectedBaths.value };
    }

    closeFilters();
    setFilters(newFilters);
    router.push('/for-sale');
  };

  return (
    <div
      className="fixed lg:absolute bg-white border rounded-xl w-full lg:w-72 px-2 mt-14 lg:mt-8 z-10 right-0 left-0 bottom-0 top-7 lg:left-auto lg:bottom-auto lg:top-auto space-y-3 py-6 lg:py-0"
      ref={dropdownRef}
    >
      <div>
        <p className="lg:hidden text-2xl font-bold">Filters</p>
      </div>
      <div className="flex border rounded-lg h-10">
        <button
          className={`flex justify-center items-center border-r w-1/3 ${
            activeTab === 'all' ? 'bg-gentle-breeze' : ''
          }`}
          onClick={() => {
            handleSaleOrRentFilter('');
            setActiveTab('all');
          }}
        >
          <p
            className={`text-sm ${
              activeTab === 'all'
                ? 'text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            All Type
          </p>
        </button>
        <button
          className={`flex justify-center items-center border-r w-1/3 ${
            activeTab === 'sale' ? 'bg-gentle-breeze' : ''
          }`}
          onClick={() => {
            handleSaleOrRentFilter('Sale');
            setActiveTab('sale');
          }}
        >
          <p
            className={`text-sm ${
              activeTab === 'sale'
                ? 'text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            For Sale
          </p>
        </button>
        <button
          className={`flex justify-center items-center w-1/3 ${
            activeTab === 'lease' ? 'bg-gentle-breeze' : ''
          }`}
          onClick={() => {
            handleSaleOrRentFilter('Lease');
            setActiveTab('lease');
          }}
        >
          <p
            className={`text-sm ${
              activeTab === 'lease'
                ? 'text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            For Rent
          </p>
        </button>
      </div>

      <BudgetFilter
        dropdownRef={dropdownRef}
        handleDropdownToggle={handleDropdownToggle}
        openDropdown={openDropdown}
        selectedBudget={selectedBudget}
        handleBudgetSelect={handleBudgetSelect}
      />

      <BedsFilter
        dropdownRef={dropdownRef}
        handleDropdownToggle={handleDropdownToggle}
        openDropdown={openDropdown}
        selectedBeds={selectedBeds}
        handleBedsSelect={handleBedsSelect}
      />

      <BathsFilter
        dropdownRef={dropdownRef}
        handleDropdownToggle={handleDropdownToggle}
        openDropdown={openDropdown}
        selectedBaths={selectedBaths}
        handleBathsSelect={handleBathsSelect}
      />

      <TypeFilter
        dropdownRef={dropdownRef}
        handleDropdownToggle={handleDropdownToggle}
        openDropdown={openDropdown}
        selectedTypes={selectedTypes}
        handleTypeCheckboxChange={handleTypeCheckboxChange}
        applyTypeFilters={handleApplyFilters}
      />

      {/* <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div className="w-6">
              <Image
                src="/images/listing/resize-square-blue.png"
                alt="filter-icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">
                Square Feet
              </p>
              <span className="text-base lg:text-sm font-semibold">
                1000+ ft<sup>2</sup>
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div className="w-6">
              <Image
                src="/images/listing/photos.png"
                alt="filter-icon"
                width={24}
                height={24}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">
                House Photos
              </p>
              <span className="text-base lg:text-sm font-semibold">
                +10 Photos
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button> */}

      {/* <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/door-dark-blue.png"
                alt="filter-icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-base lg:text-sm font-semibold">Open Houses</p>
            </div>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="ml-2 form-checkbox h-4 w-4 text-primary border-gray-300 rounded"
            />
          </div>
        </div>
      </button> */}
      <div className="flex py-4 justify-center w-full xl-2xl:hidden">
        <PrimaryButton
          label={`Apply Filters (${selectedFilters})`}
          onClick={handleApplyFilters}
          className="w-full py-3 text-white font-semibold"
        />
      </div>
    </div>
  );
};

export default FilterOptions;
