import React from 'react';

import PopularSearchList from './PopularSearchList';
import NewsLetterSubscription from './NewsLetterSubscription';
import LogoAndSocials from './LogoAndSocials';
import Policies from './Policies';

const Footer = () => {
  return (
    <div className="pb-10">
      <PopularSearchList />
      <NewsLetterSubscription />
      <LogoAndSocials />
      <Policies />
    </div>
  );
};

export default Footer;
