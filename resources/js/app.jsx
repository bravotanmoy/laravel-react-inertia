import './bootstrap';

import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

createInertiaApp({
    resolve: name => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
        return pages[`./Pages/${name}.jsx`]
    },
    setup({ el, App, props }) {
        console.log('Mounting Inertia app...');
        try {
            createRoot(el).render(<App {...props} />)
            console.log('Inertia app mounted successfully');
        } catch (error) {
            console.error('Error mounting Inertia app:', error);
            document.body.innerHTML += '<h1 style="color:red">React Error: ' + error.message + '</h1>';
        }
    },
})