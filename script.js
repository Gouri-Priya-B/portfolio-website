// ==========================================================================
// PORTFOLIO INTERACTIVE MOTIONS ENGINE
// ==========================================================================

// 1. Wait for the browser to safely parse the HTML structure into the DOM

// ==========================================================================
// PORTFOLIO INTERACTIVE MOTIONS ENGINE
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------------
    // 1. SMOOTH SCROLL NAVIGATION
    // ----------------------------------------------------------------------
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            if (this.hash !== '') {
                event.preventDefault();
                const targetID = this.hash;
                const targetSection = document.querySelector(targetID);

                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ----------------------------------------------------------------------
    // 2. DYNAMIC NAVBAR SCROLL TINT SHIFT
    // ----------------------------------------------------------------------
    const navbar = document.querySelector('.nav');

    // Monitor the window scrolling movement track in real-time
    window.addEventListener('scroll', () => {
        // If the viewport has moved down more than 50 pixels
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled'); // Inject the dark glowing state
        } else {
            navbar.classList.remove('nav-scrolled'); // Revert back to soft frosted state at the top
        }
    });

});
// ----------------------------------------------------------------------
    // 0. LIGHT / DARK MODE LOCAL STORAGE SWITCH ENGINE
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle'); // Grabs your moon icon button
    
    // Check if the user previously chose light mode in a past session
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        // If your HTML icon switches characters, you can swap it here:
        if(themeToggleBtn) themeToggleBtn.innerHTML = '☀️'; // Turn moon to sun
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            // Flip the light-mode layout class on or off the main body tag
            document.body.classList.toggle('light-mode');
            
            // Check which mode is currently running to update memory and icons
            if (document.body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light'); // Remember selection
                themeToggleBtn.innerHTML = '☀️';        // Switch icon to Sun
            } else {
                localStorage.setItem('theme', 'dark');  // Remember selection
                themeToggleBtn.innerHTML = '🌙';        // Switch icon back to Moon
            }
        });
    }
    document.querySelectorAll('.skill-toggle-box').forEach(box => {
    box.addEventListener('click', () => {
        const targetId = box.getAttribute('data-target');
        const content = document.getElementById(targetId);

        box.classList.toggle('open');
        content.classList.toggle('open');
    });
});