'use client';

import React, { useState } from 'react';
import ListingsPageComponent from '@components/listings/ListingsPageComponent';
import Banner from '@/components/listings/Banner';
import Modal from '@/components/common/modal';
import HomeValueCalculator from '@/components/homeValuation/HomeValueCalculator';
import FloatingButton from '@/components/common/FloatingButton';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <main className="flex flex-col h-auto items-center justify-between mt-[89px]">
      <div className="flex flex-col w-full justify-between text-sm lg:flex">
        <Banner />
        <ListingsPageComponent />
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <HomeValueCalculator />
        </Modal>
      </div>
      <FloatingButton onClick={handleOpenModal} />
    </main>
  );
}
