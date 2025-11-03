// Dark Mode Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Always start with dark mode
    body.classList.add('dark-mode');
    updateToggleIcon(true);
    
    // Theme toggle event listener - now just for visual feedback
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            // Add a pulse animation for feedback
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
    
    function updateToggleIcon(isDarkMode) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-moon';
        }
    }
});

// Simple pulse animation for theme toggle
function addPulseEffect() {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.style.transform = 'scale(1.1)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    }
}
