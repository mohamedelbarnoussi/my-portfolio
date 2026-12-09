
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
    
import App from './App.jsx';
import './index.css';

const particlesInit = async (engine) => {
    await loadSlim(engine);
};

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <ParticlesProvider init={particlesInit}>
                <App />
            </ParticlesProvider>
        </BrowserRouter>
    </StrictMode>
);
