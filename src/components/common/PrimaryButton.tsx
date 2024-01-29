import React from 'react';

type PrimaryButtonProps = {
  label: string;
  onClick: Function;
  className?: string;
};

const PrimaryButton = ({ label, onClick, className }: PrimaryButtonProps) => {
  const buttonClasses = `text-white font-medium bg-black px-5 py-3 rounded-3xl ${className}`;
  return (
    <div>
      <button className={buttonClasses}>{label}</button>
    </div>
  );
};

export default PrimaryButton;
