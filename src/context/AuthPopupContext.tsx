'use client';

import React, { createContext, useContext, useState } from 'react';

export const AuthPopupContext = createContext<{
  showAuthPopup: boolean;
  setShowAuthPopup: React.Dispatch<React.SetStateAction<boolean>>;
}>({
  showAuthPopup: false,
  setShowAuthPopup: () => {},
});

export const AuthPopupContextWrapper = (props: any) => {
  const [showAuthPopup, setShowAuthPopup] = useState(false);

  return (
    <AuthPopupContext.Provider value={{ showAuthPopup, setShowAuthPopup }}>
      {props.children}
    </AuthPopupContext.Provider>
  );
};

export const useAuthPopupContext = () => {
  return useContext(AuthPopupContext);
};
