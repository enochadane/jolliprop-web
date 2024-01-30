import type { Meta, StoryObj } from '@storybook/react';

import SimilarHouses from '../../../components/listings/details/SimilarHouses';
import { dummyListingData } from '../../../utils/placeholder-data';

const meta = {
  title: 'Listings/SimilarHouses',
  component: SimilarHouses,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SimilarHouses>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    listings: dummyListingData,
  },
};
