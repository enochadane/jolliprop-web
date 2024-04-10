import { Dispatch, SetStateAction } from 'react';
import { dropdownItemType } from '@/types/listings';

export type FiltersContextType = {
  openDropdown: string | null;
  activeTab: string;
  selectedTypes: dropdownItemType[];
  selectedBudget: dropdownItemType;
  selectedBeds: dropdownItemType;
  selectedBaths: dropdownItemType;
  isApplyingFilters: boolean;
  selectedFilters: number;
  setOpenDropdown: Dispatch<SetStateAction<string | null>>;
  setActiveTab: Dispatch<SetStateAction<string>>;
  setSelectedTypes: Dispatch<SetStateAction<dropdownItemType[]>>;
  setSelectedBudget: Dispatch<SetStateAction<dropdownItemType>>;
  setSelectedBeds: Dispatch<SetStateAction<dropdownItemType>>;
  setSelectedBaths: Dispatch<SetStateAction<dropdownItemType>>;
  setIsApplyingFilters: Dispatch<SetStateAction<boolean>>;
  setSelectedFilters: Dispatch<SetStateAction<number>>;
};
