'use client';

import React from 'react';
import { useParams } from 'next/navigation';

import ProfilePageComponent from '@/components/realtor-profiles/design-2/ProfilePageComponent';
import ProfilePageComponentDesign3 from '@/components/realtor-profiles/design-3/ProfilePageComponent';

const RealtorProfile = () => {
  const params = useParams();
  const { name } = params;
  console.log(name, 'profile design name');
  return (
    <div className="flex justify-center">
      {name === 'ashley' ? (
        <ProfilePageComponent />
      ) : (
        <ProfilePageComponentDesign3 />
      )}
    </div>
  );
};

export default RealtorProfile;
