'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface PixelCursorProps {
  children: React.ReactNode;
}

export default function PixelCursor({ children }: PixelCursorProps) {
  return (
    <>
      {children}
    </>
  );
}
