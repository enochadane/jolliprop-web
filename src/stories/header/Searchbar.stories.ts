import type { Meta, StoryObj } from '@storybook/react';

import Searchbar from '../../components/common/header/Searchbar';

const meta = {
  title: 'Common/Header/Searchbar',
  component: Searchbar,
  // tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Searchbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    searchText: '',
  },
};

export const WithSearchText: Story = {
  args: {
    searchText: 'search text',
  },
};
