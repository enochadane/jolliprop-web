import type { Meta, StoryObj } from '@storybook/react';

import ContactCard from '../../../components/listings/details/ContactCard';

const meta = {
  title: 'Listings/ContactCard',
  component: ContactCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ContactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    listingAddress: {
      address: '37 Fern Avenue',
      area: 'Toronto',
      county: 'ON',
    },
  },
};
