// ============================================
// Reveal.js Configuration & Initialization
// ============================================

Reveal.initialize({
    // Display settings
    width: 960,
    height: 700,
    margin: 0.1,
    minScale: 0.2,
    maxScale: 2.0,

    // Transition options
    transition: 'slide', // fade, slide, convex, concave, zoom
    transitionSpeed: 'default', // default, fast, slow
    backgroundTransition: 'fade',

    // Display the presentation in fullscreen mode
    display: 'block',

    // Push each slide change to the browser history
    history: true,

    // Enable keyboard shortcuts for navigation
    keyboard: true,

    // Enable touch navigation on mobile
    touch: true,

    // Enable mouse wheel navigation
    mouseWheel: false,

    // Center vertically
    center: true,

    // Vertical centering of slides
    verticallyCenterSlides: true,

    // Embed all revealjs and dependencies using data-src
    preloadIframes: null,

    // Parallax background image
    parallaxBackgroundImage: '',
    parallaxBackgroundSize: '',
    parallaxBackgroundHorizontal: null,
    parallaxBackgroundVertical: null,

    // Number of pixels to move the parallax background per slide
    parallaxBackgroundPosition: '0px 0px',

    // Opens links in an iframe preview overlay
    previewLinks: false,

    // Transition speed for full page slide backgrounds
    backgroundTransitionSpeed: 'default',

    // Expose the reveal object to the window so it can be accessed in other scripts
    embedded: false,

    // Flags if we should show a help overlay when the questionmark key is pressed
    help: true,

    // Flags if speaker notes should be visible to all viewers
    showNotes: false,

    // Global override for autoplaying embedded media
    autoPlayMedia: null,

    // Global override for preloading lazy-loaded iframes
    preloadIframes: null,

    // Can be used to globally disable auto-animation
    autoAnimate: true,

    // Optionally provide a custom element matcher that will be
    // used to dictate which elements animate between slides
    autoAnimateMatcher: null,

    // Number of milliseconds between automatically proceeding to the
    // next slide, disabled when set to 0, this value can be overwritten
    // by passing a delay to the getSlides() method
    autoSlide: 0,

    // Stop auto-sliding after user input
    autoSlideStoppable: true,

    // The number of milliseconds to use as a delay in navigation
    navigationMode: 'default',

    // Enable speaker notes
    plugins: [ RevealNotes ]
});

// ============================================
// Custom JavaScript
// ============================================

// Add custom animations on slide change
Reveal.on( 'slidechanged', event => {
    console.log('Slide changed to:', event.currentSlide);

    // Add animations to elements as slides come into view
    animateSlideContent(event.currentSlide);
});

// Function to animate slide content
function animateSlideContent(slide) {
    // Animate all elements with animation class
    const animatedElements = slide.querySelectorAll('[class*="animate"]');

    animatedElements.forEach((element, index) => {
        element.style.animation = 'none';

        // Trigger reflow to restart animation
        void element.offsetWidth;

        // Re-apply animation
        element.style.animation = '';
    });
}

// Add smooth scroll behavior
document.addEventListener('DOMContentLoaded', () => {
    // Enhanced navigation
    console.log('Presentation loaded successfully');

    // Add click handlers to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            // Button onclick already handled in HTML
        });
    });

    // Keyboard shortcuts info
    console.log('Controls:');
    console.log('→ / ↓ : Next slide');
    console.log('← / ↑ : Previous slide');
    console.log('f : Fullscreen');
    console.log('s : Speaker notes');
    console.log('b : Black screen');
    console.log('esc : Slide overview');
});

// ============================================
// Custom Transitions (Optional Enhancements)
// ============================================

// Add visual feedback on navigation
Reveal.on('fragmentshown', event => {
    console.log('Fragment shown');
});

Reveal.on('fragmenthidden', event => {
    console.log('Fragment hidden');
});

// ============================================
// Presentation Information
// ============================================

window.PresentationInfo = {
    author: 'Srimal',
    title: 'Personal Pitch - Developer & Researcher',
    description: 'A professional pitch presentation showcasing my journey, skills, and vision',
    slides: [
        { title: 'Title Slide', theme: 'purple' },
        { title: 'Who Am I?', theme: 'blue' },
        { title: 'Education', theme: 'green' },
        { title: 'My Journey', theme: 'purple' },
        { title: 'What I\'ve Learned', theme: 'orange' },
        { title: 'Capabilities', theme: 'indigo' },
        { title: 'Vision', theme: 'green' },
        { title: 'Thank You', theme: 'green' }
    ],
    totalSlides: 8
};

// Log presentation info
console.log('🚀 Presentation:', PresentationInfo.title);
console.log('👤 Author:', PresentationInfo.author);
console.log('📊 Total slides:', PresentationInfo.totalSlides);
