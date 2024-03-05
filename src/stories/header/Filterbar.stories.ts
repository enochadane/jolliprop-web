import type { Meta, StoryObj } from '@storybook/react';

import Filterbar from '../../components/common/header/filters/Filterbar';

const meta = {
  title: 'Common/Header/Filterbar',
  component: Filterbar,
  // tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Filterbar>;

export default meta;
type Story = StoryObj<typeof meta>;

const filterOptions = [
  {
    iconSrc: 'images/filters/house-icon.png',
    iconAlt: 'House Icon',
    label: 'Type',
    value: 'House',
  },
  {
    iconSrc: 'images/filters/price.png',
    iconAlt: 'Budget Icon',
    label: 'Budget',
    value: '$1.4M',
  },
  {
    iconSrc: 'images/filters/single-bed.png',
    iconAlt: 'Apartment Icon',
    label: 'Beds',
    value: '5 Beds',
  },
  {
    iconSrc: 'images/filters/bathroom, shower.png',
    iconAlt: 'Apartment Icon',
    label: 'Baths',
    value: '2 Baths',
  },
];

export const Base: Story = {
  args: {
    filterOptions,
  },
};
