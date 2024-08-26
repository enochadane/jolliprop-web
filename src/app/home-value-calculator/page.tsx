'use client';

import React from 'react';

import HomeValueCalculator from '@/components/homeValueCalculator/HomeValueCalculator';
// import Modal from '@/components/common/modal';
// import FloatingButton from '@/components/common/FloatingButton';

function HomeValueCalculatorPage() {
  //   const [isModalOpen, setIsModalOpen] = useState(true);

  //   const handleOpenModal = () => {
  //     setIsModalOpen(true);
  //   };

  //   const handleCloseModal = () => {
  //     setIsModalOpen(false);
  //   };

  return (
    <div>
      <div className="flex flex-col justify-center mt-32">
        {/* <Modal isOpen={isModalOpen} onClose={handleCloseModal}> */}
        <HomeValueCalculator />
        {/* </Modal> */}
      </div>
      {/* <FloatingButton onClick={handleOpenModal} /> */}
    </div>
  );
}

export default HomeValueCalculatorPage;
