import type { Meta, StoryObj } from '@storybook/react';

import Footbar from '../../components/common/footer/Footbar';

const meta = {
  title: 'Common/Footer/Footbar',
  component: Footbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Footbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    isFootbarHidden: false,
    onSortButtonClick: () => {},
    setIsFootbarHidden: () => {},
  },
};

export const LoggedInUser: Story = {
  args: {
    isFootbarHidden: true,
    onSortButtonClick: () => {},
    setIsFootbarHidden: () => {},
  },
};
