import type { Meta, StoryObj } from '@storybook/react';

import PriceTaxHistoryCard from '../../../components/listings/details/PriceTaxHistoryCard';

const meta = {
  title: 'Listings/PriceTaxHistoryCard',
  component: PriceTaxHistoryCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PriceTaxHistoryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
