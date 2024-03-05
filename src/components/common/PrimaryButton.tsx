import React from 'react';

type PrimaryButtonProps = {
  label: string;
  onClick: () => void;
  className?: string;
};

const PrimaryButton = ({ label, className, onClick }: PrimaryButtonProps) => {
  const buttonClasses = `text-white font-semibold bg-black px-5 py-3 rounded-3xl ${className}`;
  return (
    <div className="w-full">
      <button className={buttonClasses} onClick={onClick}>
        {label}
      </button>
    </div>
  );
};

export default PrimaryButton;
