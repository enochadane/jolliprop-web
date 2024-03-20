'use client';

import React from 'react';

import AuthPopup from '@/components/auth/AuthPopup';
import { useAuthContext } from '@/context/AuthContext';

export default function ListingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { showAuthPopup } = useAuthContext();

  return (
    <div className="">
      {children}
      {showAuthPopup && (
        <div className="fixed inset-0 flex items-center justify-center px-8 bg-gray-900 bg-opacity-50 z-50">
          <AuthPopup />
        </div>
      )}
    </div>
  );
}
