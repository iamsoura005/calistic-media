"use client";

import React from 'react';

export default function Preloader() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#030303] flex items-center justify-center overflow-hidden">
      <div className="loader">
        <span><span></span><span></span><span></span><span></span></span>
        <div className="base">
          <span></span>
          <div className="face"></div>
        </div>
      </div>
      <div className="longfazers">
        <span></span><span></span><span></span><span></span>
      </div>
    </div>
  );
}
