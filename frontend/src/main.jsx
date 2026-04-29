import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

 // import './index.css';
import App from './App.jsx';

import AOS from 'aos';
import 'aos/dist/aos.css';

function Root() {

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            offset: 120,
            easing: "ease-out-cubic"
        });
    }, []);

    return (
        <StrictMode>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </StrictMode>
    );
}

createRoot(document.getElementById('root')).render(<Root />);