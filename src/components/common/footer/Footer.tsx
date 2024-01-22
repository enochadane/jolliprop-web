import React from 'react';

import PopularSearchList from './PopularSearchList';
import NewsLetterSubscription from './NewsLetterSubscription';
import LogoAndSocials from './LogoAndSocials';
import Policies from './Policies';

type FooterProps = {};

const Footer = (props: FooterProps) => {
  return (
    <div>
      <PopularSearchList />
      <NewsLetterSubscription />
      <LogoAndSocials />
      <Policies />
    </div>
  );
};

export default Footer;
