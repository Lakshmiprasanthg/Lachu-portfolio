// Typing Animation for Hero Section
document.addEventListener('DOMContentLoaded', function() {
    const typingElement = document.getElementById('typing-animation');
    if (!typingElement) return;

    const words = [
        'Full Stack Developer',
        'Data Analyst',
        'React Developer',
        'Power BI Expert',
        'Web Designer',
        'Data Visualizer'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            // Add character
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        // If word is complete
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at end of word
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing animation
    type();
});

// Additional typing effect for other sections (if needed)
function createTypingEffect(element, text, speed = 50) {
    if (!element) return;
    
    element.textContent = '';
    let i = 0;
    
    function typeChar() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeChar, speed);
        }
    }
    
    typeChar();
}

// Typewriter effect for section titles when they come into view
function initSectionTitleTyping() {
    const sectionTitles = document.querySelectorAll('.section-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('typed')) {
                const originalText = entry.target.textContent;
                entry.target.classList.add('typed');
                createTypingEffect(entry.target, originalText, 80);
            }
        });
    }, { threshold: 0.5 });

    sectionTitles.forEach(title => observer.observe(title));
}

// Initialize section title typing on load
document.addEventListener('DOMContentLoaded', initSectionTitleTyping);
