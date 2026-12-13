import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(<React.StrictMode><App framework="React + TypeScript + Tailwind CSS" /></React.StrictMode>);
