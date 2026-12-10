const fs = require('fs');

let body = fs.readFileSync('src/body.html', 'utf-8');
// Remove scripts
body = body.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
// Fix image paths
body = body.replace(/src="logo.svg"/g, 'src="https://www.pekingblaricum.nl/logo.svg"');
body = body.replace(/href="logo.svg"/g, 'href="https://www.pekingblaricum.nl/logo.svg"');
body = body.replace(/href="menukaart-afbeelding.png"/g, 'href="https://www.pekingblaricum.nl/menukaart-afbeelding.png"');

let appCode = `import { useEffect, useRef } from 'react';
import './style.css';
import './peking-inline.css';

export default function App() {
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    // script.js logic
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');
    if (navToggle && nav) {
        navToggle.addEventListener('click', function() {
            const open = nav.classList.toggle('open');
            navToggle.classList.toggle('open', open);
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            document.body.style.overflow = open ? 'hidden' : '';
        });
        nav.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                nav.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    const header = document.getElementById('header');
    if (header) {
        const onScroll = function() {
            if (window.scrollY > 30) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    const hoursStatus = document.getElementById('hoursStatus');
    if (hoursStatus) {
        const updateStatus = function() {
            const now = new Date();
            const day = now.getDay();
            const hour = now.getHours();
            const min = now.getMinutes();
            const time = hour + min / 60;
            if (day === 2) {
                hoursStatus.textContent = 'Momenteel gesloten - dinsdag zijn wij gesloten';
                hoursStatus.className = 'hours-status closed';
            } else if (time >= 16 && time < 20.75) {
                hoursStatus.textContent = 'Nu geopend - keuken tot 20:45';
                hoursStatus.className = 'hours-status open';
            } else if (time >= 20.75 && time < 21) {
                hoursStatus.textContent = 'Bijna sluitingstijd - nog even snel langskomen!';
                hoursStatus.className = 'hours-status open';
            } else {
                hoursStatus.textContent = 'Momenteel gesloten - open van 16:00 tot 21:00';
                hoursStatus.className = 'hours-status closed';
            }
        };
        updateStatus();
        setInterval(updateStatus, 60000);
    }

    const days = ['Zondag','Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag'];
    const todayName = days[new Date().getDay()];
    document.querySelectorAll('.hours-row').forEach(function(row) {
        const dayEl = row.querySelector('.hours-day');
        if (dayEl && dayEl.textContent === todayName) row.classList.add('today');
    });

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.section, .stat-card, .contact-block').forEach(function(el) {
            el.classList.add('reveal');
            observer.observe(el);
        });
    }
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: \`${body.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />;
}
`;
fs.writeFileSync('src/App.tsx', appCode);
console.log('App.tsx updated');
