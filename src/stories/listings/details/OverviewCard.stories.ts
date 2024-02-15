import type { Meta, StoryObj } from '@storybook/react';

import OverviewCard from '../../../components/listings/details/OverviewCard';

const meta = {
  title: 'Listings/OverviewCard',
  component: OverviewCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof OverviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    overviewData: {
      yearBuilt: '16-30 years',
      style: 'Single Family',
      garage: 2,
      additionalText: 'This is additional text.',
    },
  },
};
