import type { Meta, StoryObj } from '@storybook/react';

import Header from '../../components/common/header/Header';

const meta = {
  title: 'Common/Header/Header',
  component: Header,
  // tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    loggedInUser: false,
  },
};

export const LoggedInUser: Story = {
  args: {
    loggedInUser: true,
  },
};
