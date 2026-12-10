const fs = require('fs');
let html = fs.readFileSync('peking.html', 'utf-8');

// Extract the body content inside <body>...</body>
let bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
let bodyContent = bodyMatch ? bodyMatch[1] : '';

// Remove script tags
bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

// Fix HTML to JSX
bodyContent = bodyContent.replace(/class=/g, 'className=');
bodyContent = bodyContent.replace(/colspan=/g, 'colSpan=');
bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
    // very basic inline style converter for the few styles we have
    const rules = p1.split(';').filter(r => r.trim() !== '');
    const reactStyle = rules.map(rule => {
        let [key, val] = rule.split(':');
        if (!key || !val) return '';
        key = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        return `${key}: "${val.trim()}"`;
    }).join(', ');
    return `style={{${reactStyle}}}`;
});
// Self closing tags
bodyContent = bodyContent.replace(/<br>/g, '<br />');
bodyContent = bodyContent.replace(/<img([^>]*)>/g, (match, p1) => {
    if (p1.endsWith('/')) return match;
    return `<img${p1} />`;
});
bodyContent = bodyContent.replace(/&euro;/g, '€');
// Replace HTML entities for emojis
bodyContent = bodyContent.replace(/&#128336;/g, '🕰️');
bodyContent = bodyContent.replace(/&#128205;/g, '📍');
bodyContent = bodyContent.replace(/&#127942;/g, '🏆');
bodyContent = bodyContent.replace(/&#128222;/g, '📞');

// We need to keep the style block if it's there, but better to extract it to a separate CSS file or handle it.
// The original HTML has a `<style>` block in <head>. Let's extract that.
let headMatch = html.match(/<head>([\s\S]*?)<\/head>/);
let headContent = headMatch ? headMatch[1] : '';
let styleMatch = headContent.match(/<style>([\s\S]*?)<\/style>/);
let styleContent = styleMatch ? styleMatch[1] : '';

fs.writeFileSync('src/peking.css', styleContent);

let reactCode = `import React, { useState, useEffect } from 'react';
import './peking.css';

export default function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const header = document.getElementById('header');
            if (header) {
                if (window.scrollY > 10) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <div className="peking-app">
            ${bodyContent}
        </div>
    );
}
`;

// Fix the toggle menu logic in the react code
reactCode = reactCode.replace(
    /id="navToggle".*?aria-expanded="false"/,
    `id="navToggle" aria-label="Menu openen" aria-expanded={isMenuOpen} className={\`nav-toggle \${isMenuOpen ? 'open' : ''}\`} onClick={toggleMenu}`
);
reactCode = reactCode.replace(
    /id="nav" className="nav"/,
    `id="nav" className={\`nav \${isMenuOpen ? 'open' : ''}\`}`
);

// Close empty tags
reactCode = reactCode.replace(/<span([^>]*)><\/span>/g, '<span$1 />');

fs.writeFileSync('src/App.tsx', reactCode);
console.log('Conversion complete');
