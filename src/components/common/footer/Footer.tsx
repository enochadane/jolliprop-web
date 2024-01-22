import React from 'react';
import Image from 'next/image';
import { CiTwitter } from 'react-icons/ci';
import { RiFacebookBoxLine } from 'react-icons/ri';
import { PiInstagramLogo, PiLinkedinLogo } from 'react-icons/pi';

import PrimaryButton from '../PrimaryButton';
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
