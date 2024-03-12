'use client';

import React from 'react';

import AuthPopup from '@/components/auth/AuthPopup';
import { useAuthPopupContext } from '@/context/AuthPopupContext';

export default function ListingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { showAuthPopup } = useAuthPopupContext();

  return (
    <html lang="en">
      <body className="">
        {children}
        {showAuthPopup && (
          <div className="fixed inset-0 flex items-center justify-center px-8 bg-gray-900 bg-opacity-50 z-50">
            <AuthPopup />
          </div>
        )}
      </body>
    </html>
  );
}
