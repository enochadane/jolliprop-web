'use client';

import React, { createContext, useContext, useState } from 'react';

export const AuthContext = createContext<{
  showAuthPopup: boolean;
  setShowAuthPopup: React.Dispatch<React.SetStateAction<boolean>>;
  triggeredByFeature: boolean;
  setTriggeredByFeature: React.Dispatch<React.SetStateAction<boolean>>;
  userIsLoggedIn: boolean;
  setUserIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}>({
  showAuthPopup: false,
  setShowAuthPopup: () => {},
  triggeredByFeature: false,
  setTriggeredByFeature: () => {},
  userIsLoggedIn: false,
  setUserIsLoggedIn: () => {},
});

export const AuthContextWrapper = (props: any) => {
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [triggeredByFeature, setTriggeredByFeature] = useState(false);
  const [userIsLoggedIn, setUserIsLoggedIn] = useState(false);

  return (
    <AuthContext.Provider
      value={{
        showAuthPopup,
        setShowAuthPopup,
        triggeredByFeature,
        setTriggeredByFeature,
        userIsLoggedIn,
        setUserIsLoggedIn,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  return useContext(AuthContext);
};
