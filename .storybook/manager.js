import { addons } from '@storybook/addons';
import { themes } from '@storybook/theming';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandImage: '/icon.svg',
    brandTitle: 'Shaurya Chaudhary Components',
    brandUrl: 'https://shaurya-chaudhary.vercel.app',
  },
});
