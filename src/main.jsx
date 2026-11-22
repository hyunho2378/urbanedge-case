import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { applyTokens } from './tokens.js';
import './index.css';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const toTop = () => window.scrollTo(0, 0);
toTop();
window.addEventListener('load', toTop);
window.addEventListener('pageshow', (e) => { if (!e.persisted) toTop(); });
window.addEventListener('beforeunload', toTop);
applyTokens();

createRoot(document.getElementById('root')).render(<App />);
