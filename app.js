// DOM Elements
const app = document.getElementById('app');
const themeToggleBtn = document.getElementById('theme-toggle');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings');
const clearDataBtn = document.getElementById('clear-data');
const toastContainer = document.getElementById('toast-container');
const featuresLoader = document.getElementById('features-loader');
const featuresContent = document.getElementById('features-content');

// Helper - Ripple Effect
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];

    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

// State Management
const STATE = {
    theme: localStorage.getItem('theme') || 'dark'
};

// Theme Management
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

themeToggleBtn.addEventListener('click', () => {
    STATE.theme = STATE.theme === 'light' ? 'dark' : 'light';
    applyTheme(STATE.theme);
});

// Initialization
function init() {
    applyTheme(STATE.theme);

    // Simulate data loading
    setTimeout(() => {
        loadFeatures();
    }, 1500); // 1.5s delay to show skeleton

    // Register SW
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
}

// Feature Loading
function loadFeatures() {
    const features = [
        { title: 'Lightning Fast', desc: 'optimized for speed with zero blocking scripts.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>' },
        { title: 'Offline Ready', desc: 'Works without internet thanks to PWA caching.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0119 12.55M5 12.55a10.94 10.94 0 015.17-1.48m5.56 0a10.93 10.93 0 011.75.29M9.17 14.65a6.63 6.63 0 01.83-.15m6 0a6.56 6.56 0 012.33.6M6.42 17.15a2.29 2.29 0 011.18-.35m8.8 0a2.29 2.29 0 011.07.27M12 21a1 1 0 100-2 1 1 0 000 2z"></path></svg>' },
        { title: 'Secure by Design', desc: 'Built with modern security standards in mind.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>' },
        { title: 'Premium UI', desc: 'Aesthetics that delight users on every interaction.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>' },
    ];

    let html = '';
    features.forEach((f, index) => {
        html += `
        <div class="feature-card" style="animation: slideUpFade 0.5s ease-out forwards ${index * 0.1}s; opacity: 0; transform: translateY(20px);">
            <div class="feature-icon">${f.icon}</div>
            <h3 class="feature-title">${f.title}</h3>
            <p class="feature-desc">${f.desc}</p>
        </div>
        `;
    });

    featuresLoader.classList.add('hidden');
    featuresContent.classList.remove('hidden');
    featuresContent.innerHTML = html;
}

// Modal Logic
function openSettings() {
    settingsModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeSettings() {
    settingsModal.classList.remove('open');
    document.body.style.overflow = '';
}

settingsBtn.addEventListener('click', openSettings);
closeSettingsBtn.addEventListener('click', closeSettings);
settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) closeSettings();
});

// Toast Logic
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

clearDataBtn.addEventListener('click', () => {
    localStorage.clear();
    showToast('Data cleared!');
    setTimeout(() => {
        window.location.reload();
    }, 1000);
});

// Primary Button Action
document.querySelector('.btn-primary').addEventListener('click', () => {
    showToast('Welcome to the Premium Experience!');
});

// Start App
init();
