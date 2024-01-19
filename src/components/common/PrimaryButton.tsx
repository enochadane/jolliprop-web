import React from 'react';

type PrimaryButtonProps = {
  label: string;
  onClick: Function;
};

const PrimaryButton = ({ label, onClick }: PrimaryButtonProps) => {
  return (
    <div>
      <button className="text-white font-medium bg-black px-5 py-3 rounded-3xl">
        {label}
      </button>
    </div>
  );
};

export default PrimaryButton;
