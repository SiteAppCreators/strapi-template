'use client';

import React, { createContext, useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material';
import theme from '../../app/theme';

export default function Providers({ children }) {
    return (
        <ThemeProvider theme={theme}>
            {children}
        </ThemeProvider>
    );
}


