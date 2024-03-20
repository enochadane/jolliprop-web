'use client';

import React, { createContext, useContext, useState } from 'react';

export const AuthPopupContext = createContext<{
  showAuthPopup: boolean;
  setShowAuthPopup: React.Dispatch<React.SetStateAction<boolean>>;
  triggeredByFeature: boolean;
  setTriggeredByFeature: React.Dispatch<React.SetStateAction<boolean>>;
}>({
  showAuthPopup: false,
  setShowAuthPopup: () => {},
  triggeredByFeature: false,
  setTriggeredByFeature: () => {},
});

export const AuthPopupContextWrapper = (props: any) => {
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [triggeredByFeature, setTriggeredByFeature] = useState(false);

  return (
    <AuthPopupContext.Provider
      value={{
        showAuthPopup,
        setShowAuthPopup,
        triggeredByFeature,
        setTriggeredByFeature,
      }}
    >
      {props.children}
    </AuthPopupContext.Provider>
  );
};

export const useAuthPopupContext = () => {
  return useContext(AuthPopupContext);
};
