
import Particles from '@tsparticles/react';

import './App.css';
import { Route, Routes ,useLocation} from 'react-router-dom';

import Home from './containers/home';
import About from './containers/about';
import Portfolio from './containers/portfolio';
import Skills from './containers/skills';
import Contact from './containers/contact';
import Resume from './containers/resume';
import Navbar from './components/navBar';

function App() {
    const location=useLocation();
    
    

    const options = {
        fullScreen: {
            enable: true,
            zIndex: -1
        },
        background: {
            color: '#1d1d1d'
        },
        particles: {
            number: {
                value: 80
            },
            color: {
                value: '#ffffff'
            },
            links: {
                enable: true,
                color: '#ffffff',
                distance: 150,
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 2
            },
            size: {
                value: {
                    min: 1,
                    max: 4
                }
            },
            opacity: {
                value: 0.5
            }
        }

        
    };
    const renderParticleJsinHomePage=location.pathname=="/"

    return (
        <div className="App">
        {
            renderParticleJsinHomePage && <Particles
                id="tsparticles"
                options={options}
            />
        }


            

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/skilles" element={<Skills />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/resume" element={<Resume />} />
            </Routes>

        </div>
    );
}

export default App;
