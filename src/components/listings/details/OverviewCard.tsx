import React from 'react';
import Image from 'next/image';

type Props = {};

const OverviewCard = (props: Props) => {
  return (
    <div className='py-5'>
      <div className="grid grid-cols-2 gap-5 lg:flex lg:space-x-5">
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/built_year.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Years Built</p>
            <p className="text-xl font-medium">23 January 2018</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/house.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Home type</p>
            <p className="text-xl font-medium">Single Family</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/car.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Garage</p>
            <p className="text-xl font-medium">Single Garage</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/pet.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Pets Friendly</p>
            <p className="text-xl font-medium">Yes</p>
          </div>
        </div>
      </div>
      <div className='space-y-5 py-5'>
        <p>
          This is a rare opportunity to move into all of the action at Kierland
          Commons. This 1 Bed and 1.5 Bathunit sits just under 1,300 square feet
          and is the largest one-bedroom floor plan available in this area with
          a true private yard space that can't be found in similar unit sizes.
          Typical one-bedroom plans in this area are nearly half the size! The
          north facing private yard space has artificial turf, the ability to
          have yourOWN Barbeque, and allows for a large seating area in the
          privacy of your own yard. The powder room isfantastic for entertaining
          and not requiring your guests to use the master bathroom.
        </p>
        <p>
          Floor to ceilingwindows in the 13-foot vaulted entry provide beautiful
          natural light throughout the entire space. All lights were replaced
          with LED's in September of 2022 to improv the lighting quality and
          efficiency. Remote Activated Shades that shield light in the living
          room and blackout shades in the bedroom are great for an afternoon nap
          or getting a good night sleep! A built-in desk for a Work From Home
          Office sits along thewindow line for an amazing home office.
        </p>
        <p>
          In 2018, this unit was completely refreshed, including new cabinets,
          in the kitchen and both bathrooms, fresh paint, new flooring
          throughout the entire unit, an upgraded closet design, wiring, and a
          new water heater. The living room is pre-wired for surround sound if
          desired.
        </p>
      </div>
    </div>
  );
};

export default OverviewCard;
