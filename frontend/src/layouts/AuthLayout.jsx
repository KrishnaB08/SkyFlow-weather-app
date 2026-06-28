import React from 'react';
import { Outlet } from 'react-router-dom';

/** Centered glass layout for authentication pages */
const AuthLayout = () => (
  <div className="relative min-h-screen flex items-center justify-center px-4 py-12">
    <Outlet />
  </div>
);

export default AuthLayout;
