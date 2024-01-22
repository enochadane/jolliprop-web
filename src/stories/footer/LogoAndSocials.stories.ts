import type { Meta, StoryObj } from '@storybook/react';

import LogoAndSocials from '../../components/common/footer/LogoAndSocials';

const meta = {
  title: 'Common/Footer/LogoAndSocials',
  component: LogoAndSocials,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof LogoAndSocials>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};
