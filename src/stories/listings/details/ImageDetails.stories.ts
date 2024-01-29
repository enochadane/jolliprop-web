import type { Meta, StoryObj } from '@storybook/react';

import ImageDetails from '../../../components/listings/details/ImageDetails';
import { dummyListingData } from '../../../utils/placeholder-data';

const meta = {
  title: 'Listings/ImageDetails',
  component: ImageDetails,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ImageDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
