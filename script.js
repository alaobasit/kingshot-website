// script.js

// Grab the language select dropdown
const langSelect = document.getElementById('lang-select');

// Function to switch languages
function switchLanguage(lang) {
    // Select all elements with data-en and data-fr attributes
    const elements = document.querySelectorAll('[data-en][data-fr]');
    elements.forEach(el => {
        if (lang === 'en') {
            el.textContent = el.getAttribute('data-en');
        } else if (lang === 'fr') {
            el.textContent = el.getAttribute('data-fr');
        }
    });
}

// Listen for changes on the dropdown
if (langSelect) {
    langSelect.addEventListener('change', (e) => {
        switchLanguage(e.target.value);
    });
    // Set initial language based on default selection
    switchLanguage(langSelect.value);
}

// ---------------------
// Portfolio Filter (Corrected)
// ---------------------
// Only run if filter buttons exist
const filterBtns = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.masonry-item');

if (filterBtns.length && items.length) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from previous button, if any
            const activeBtn = document.querySelector('.filter-btn.active');
            if (activeBtn) activeBtn.classList.remove('active');
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            items.forEach(item => {
                // Show item if filter matches or filter is 'all', otherwise hide
                if (filter === "all" || item.classList.contains(filter)) {
                    item.style.display = "inline-block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}